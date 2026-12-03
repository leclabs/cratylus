// Uninstall's writes to the harness's own settings replace the file whole too
// (design/decisions/host-settings-are-replaced-whole.md): where a write fails mid-way the
// settings stand as they were, named in the report as left with the reason, and the
// uninstall carries on; a settings file that cannot be read is left and named alike.

import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// A write through a file descriptor — how the shared writer fills its replacement —
// leaves four bytes and fails; every other write goes through.
const disk = vi.hoisted(() => ({ full: false }));
vi.mock('node:fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:fs')>();
  return {
    ...actual,
    writeFileSync: (
      ...args: Parameters<typeof actual.writeFileSync>
    ): ReturnType<typeof actual.writeFileSync> => {
      const [target, data, ...rest] = args;
      if (disk.full && typeof target === 'number') {
        actual.writeFileSync(target, String(data).slice(0, 4));
        throw new Error('disk full mid-way');
      }
      return actual.writeFileSync(target, data, ...rest);
    },
  };
});

import { adapterByName } from '../../src/adapters/registry/index.js';
import { runInstall } from '../../src/cli/commands/install.js';
import { runUninstall } from '../../src/cli/commands/uninstall.js';
import type { ProjectablePlugin } from '../../src/project/index.js';
import { FIXTURE_MANIFEST } from '../fixture-manifest.js';
import { fixtureAgentSource } from './helpers.js';

const roots: string[] = [];
let home: string;
let out: string;
beforeEach(() => {
  const root = mkdtempSync(join(tmpdir(), 'uninstall-settings-'));
  roots.push(root);
  home = join(root, 'home');
  out = '';
  for (const stream of [process.stdout, process.stderr])
    vi.spyOn(stream, 'write').mockImplementation((s) => {
      out += String(s);
      return true;
    });
  vi.spyOn(console, 'log').mockImplementation((...a) => {
    out += `${a.join(' ')}\n`;
  });
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  disk.full = false;
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  for (const r of roots) rmSync(r, { recursive: true, force: true });
  roots.length = 0;
});

/** An earlier installation's deploy record, as that layout kept it. */
function record(manifest: Record<string, unknown>): void {
  const file = join(home, '.omp', '.forge', 'deploy-manifest.json');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify({ version: 1, kinds: {}, ...manifest }));
}

function seed(rel: string, text: string): string {
  const file = join(home, '.omp', rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return file;
}

describe('the lines install inserted into the host’s config.yml', () => {
  const HOST = 'theme: dark\n';
  const INSERTED = ['statusLine:\n', '  preset: custom\n'];
  const recorded = () =>
    record({
      hostEdits: {
        'agent/config.yml': {
          created: false,
          hunks: [{ context: HOST, before: [], after: INSERTED }],
        },
      },
    });

  it('are taken out by replacing the file whole', () => {
    const file = seed('agent/config.yml', HOST + INSERTED.join(''));
    recorded();
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(readFileSync(file, 'utf8')).toBe(HOST);
  });

  it('stay, the file intact, where the write fails mid-way, and the report names why', () => {
    const text = HOST + INSERTED.join('');
    const file = seed('agent/config.yml', text);
    recorded();
    disk.full = true;
    runUninstall({ harness: 'omp', home });
    disk.full = false;
    expect(readFileSync(file, 'utf8')).toBe(text);
    expect(readdirSync(dirname(file))).toEqual(['config.yml']);
    expect(out).toContain(file);
    expect(out).toContain('disk full mid-way');
    expect(out).not.toMatch(/removed.*preset: custom/s);
  });

  it('stay, and the uninstall carries on, where the file cannot be read', () => {
    const file = join(home, '.omp', 'agent', 'config.yml');
    mkdirSync(file, { recursive: true });
    recorded();
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(statSync(file).isDirectory()).toBe(true);
    expect(out).toContain(file);
    expect(out).toContain('EISDIR');
  });
});

describe('the status line install placed in an earlier layout’s settings', () => {
  const rel = adapterByName('omp').hooksFile;
  const HOST = '{\n  "theme": "dark"\n}\n';
  const PLACED =
    '{\n  "theme": "dark",\n  "statusLine": {\n    "type": "command",\n    "command": "badge"\n  }\n}\n';
  const recorded = () =>
    record({ statusLine: { placed: 'badge', host: null } });

  it('is taken out by replacing the file whole', () => {
    const file = seed(rel, PLACED);
    recorded();
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(readFileSync(file, 'utf8')).toBe(HOST);
  });

  it('stays, the file intact, where the write fails mid-way, and the report names why', () => {
    const file = seed(rel, PLACED);
    recorded();
    disk.full = true;
    runUninstall({ harness: 'omp', home });
    disk.full = false;
    expect(readFileSync(file, 'utf8')).toBe(PLACED);
    expect(readdirSync(dirname(file))).toEqual([rel.split('/').pop()]);
    expect(out).toContain(file);
    expect(out).toContain('disk full mid-way');
  });
});

describe('the shared agent runtime config an earlier layout wrote into', () => {
  const HOST_KEYS = { theme: 'dark', events: { custom: 1 } };
  const WITH_STANZA = {
    ...HOST_KEYS,
    harnesses: { omp: { a: 1 }, other: { b: 2 } },
  };
  const json = (doc: unknown) => `${JSON.stringify(doc, null, 2)}\n`;
  /** The runtime config at `$AGENT_RUNTIME_CONFIG`, the record of an earlier install
   *  that kept none of its digests, so every part of omp's is its to take out. */
  function runtimeConfig(text?: string): string {
    const file = join(home, '..', 'shared', 'runtime.json');
    mkdirSync(dirname(file), { recursive: true });
    if (text !== undefined) writeFileSync(file, text);
    vi.stubEnv('AGENT_RUNTIME_CONFIG', file);
    record({});
    return file;
  }

  it('has omp’s stanza taken out by replacing the file whole, the host’s keys and the other harness’s stanza kept', () => {
    const file = runtimeConfig(json(WITH_STANZA));
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(readFileSync(file, 'utf8')).toBe(
      json({ ...HOST_KEYS, harnesses: { other: { b: 2 } } }),
    );
  });

  it('stands, the file intact, where the write fails mid-way, and the report names why', () => {
    const text = json(WITH_STANZA);
    const file = runtimeConfig(text);
    disk.full = true;
    runUninstall({ harness: 'omp', home });
    disk.full = false;
    expect(readFileSync(file, 'utf8')).toBe(text);
    expect(readdirSync(dirname(file))).toEqual(['runtime.json']);
    expect(out).toContain(file);
    expect(out).toContain('disk full mid-way');
    expect(out).not.toMatch(/removed(.|\n)*harnesses\.omp/);
  });

  it('goes whole where nothing is left in it', () => {
    const file = runtimeConfig(json({ harnesses: { omp: { a: 1 } } }));
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(existsSync(file)).toBe(false);
  });

  it('is left, and named, where it cannot be read, the uninstall carrying on', () => {
    const file = join(home, '..', 'shared', 'runtime.json');
    mkdirSync(file, { recursive: true });
    runtimeConfig();
    expect(runUninstall({ harness: 'omp', home })).toBe(0);
    expect(statSync(file).isDirectory()).toBe(true);
    expect(out).toContain(file);
    expect(out).toContain('EISDIR');
  });

  it('is never written by an install, whatever state it is in', async () => {
    const dir = join(home, '..', 'shared');
    const unreadable = join(dir, 'runtime.json');
    mkdirSync(unreadable, { recursive: true });
    vi.stubEnv('AGENT_RUNTIME_CONFIG', unreadable);
    const agents = mkdtempSync(join(dir, 'agents-'));
    writeFileSync(
      join(agents, 'alpha.ts'),
      fixtureAgentSource('alpha', {
        routing: { tier: 'frontier', effort: 'high' },
      }),
    );
    const plugin: ProjectablePlugin = {
      name: 'runtime-config-fixture',
      manifest: FIXTURE_MANIFEST,
      agents,
    };
    mkdirSync(join(home, '..', 'cwd'), { recursive: true });
    expect(
      await runInstall({
        harness: 'omp',
        home,
        cwd: join(home, '..', 'cwd'),
        canon: plugin as never,
      }),
    ).toBe(0);
    expect(statSync(unreadable).isDirectory()).toBe(true);
    expect(readdirSync(unreadable)).toEqual([]);
  });
});
