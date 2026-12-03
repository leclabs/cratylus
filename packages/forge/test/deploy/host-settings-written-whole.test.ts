// Every write cratylus makes to the harness's own settings replaces the file whole
// (design/decisions/host-settings-are-replaced-whole.md): the dispatch-depth, model-roles
// and status-line writers share one writer, so a write that fails mid-way leaves the
// product owner's settings intact, and a settings file that cannot be read is left alone
// and named in a warning while install completes the rest.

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
import type { StatusSegmentHost } from '../../src/core/harness-adapter.js';
import { raiseDispatchDepth } from '../../src/deploy/dispatch-depth.js';
import { addModelRoles } from '../../src/deploy/model-roles.js';
import { ensureStatusSegment } from '../../src/deploy/status-line.js';
import type { ProjectablePlugin } from '../../src/project/index.js';
import { FIXTURE_MANIFEST } from '../fixture-manifest.js';
import { fixtureAgentSource } from './helpers.js';

const roots: string[] = [];
function scratch(): string {
  const root = mkdtempSync(join(tmpdir(), 'host-settings-'));
  roots.push(root);
  return root;
}
afterEach(() => {
  disk.full = false;
  vi.restoreAllMocks();
  for (const r of roots) rmSync(r, { recursive: true, force: true });
  roots.length = 0;
});

describe('a settings file whose write fails mid-way is left intact', () => {
  const STATUS = adapterByName('omp').statusSegment as StatusSegmentHost;
  const DEPTH = { setting: 'task.maxRecursionDepth', harnessDefault: 1 };
  const WANTED = [{ role: 'frontier', value: 'openai/picked' }];

  /** A settings file holding `text`, and what became of a write that runs out of disk. */
  function failing<R>(text: string, write: (path: string) => R) {
    const dir = scratch();
    const path = join(dir, 'config.yml');
    writeFileSync(path, text);
    disk.full = true;
    const result = write(path);
    disk.full = false;
    return {
      result,
      kept: readFileSync(path, 'utf8') === text,
      entries: readdirSync(dir),
    };
  }

  const YAML = '# mine\ntheme: dark\nmodelRoles:\n  default: a/b\n';

  it('for the dispatch-depth writer', () => {
    const run = failing(YAML, (path) => raiseDispatchDepth(path, DEPTH, 2));
    expect(run.result).toMatchObject({
      state: 'refused',
      reason: 'disk full mid-way',
    });
    expect(run.kept).toBe(true);
    expect(run.entries).toEqual(['config.yml']);
  });

  it.each([
    ['a YAML file', YAML],
    ['a JSON document', '{\n  "theme": "dark"\n}\n'],
  ])('for the model-roles writer, in %s', (_, text) => {
    const run = failing(text, (path) => addModelRoles(path, WANTED));
    expect(run.result).toMatchObject({
      wrote: false,
      added: [],
      refused: 'disk full mid-way',
    });
    expect(run.kept).toBe(true);
    expect(run.entries).toEqual(['config.yml']);
  });

  it.each([
    ['adding the layout', YAML],
    [
      'showing the row beneath the editor',
      'statusLine:\n  preset: default\n  showHookStatus: false\n',
    ],
  ])('for the status-line writer, %s', (_, text) => {
    const run = failing(text, (path) => ensureStatusSegment(path, STATUS));
    expect(run.result).toMatchObject({
      state: 'refused',
      wrote: false,
      refused: 'disk full mid-way',
    });
    expect(run.kept).toBe(true);
    expect(run.entries).toEqual(['config.yml']);
  });

  it('leaves no file where the settings file did not exist', () => {
    const dir = scratch();
    const path = join(dir, 'agent', 'config.yml');
    disk.full = true;
    expect(addModelRoles(path, WANTED).refused).toBe('disk full mid-way');
    expect(ensureStatusSegment(path, STATUS).state).toBe('refused');
    expect(existsSync(path)).toBe(false);
    expect(readdirSync(dirname(path))).toEqual([]);
  });
});

describe('the writers refuse a settings file they cannot read, naming why', () => {
  /** A settings path holding a directory: reading it fails with EISDIR. */
  function unreadable(): string {
    const path = join(scratch(), 'config.yml');
    mkdirSync(path);
    return path;
  }

  it('in the model-roles writer', () => {
    const path = unreadable();
    expect(addModelRoles(path, [], { dry: true })).toMatchObject({
      path,
      host: [],
      wrote: false,
      refused: expect.stringMatching(/EISDIR/),
    });
  });

  it('in the status-line writer', () => {
    const path = unreadable();
    const host = adapterByName('omp').statusSegment as StatusSegmentHost;
    expect(ensureStatusSegment(path, host)).toMatchObject({
      path,
      state: 'refused',
      wrote: false,
      refused: expect.stringMatching(/EISDIR/),
    });
    expect(statSync(path).isDirectory()).toBe(true);
  });
});

describe('a user install over a settings file it cannot read', () => {
  let root: string;
  let home: string;
  let out: string;
  const config = () => join(home, '.omp', 'agent', 'config.yml');

  beforeEach(() => {
    root = scratch();
    home = join(root, 'home');
    const cwd = join(root, 'cwd');
    mkdirSync(cwd, { recursive: true });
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

  const install = (extra: Partial<Parameters<typeof runInstall>[0]> = {}) => {
    const agents = mkdtempSync(join(root, 'agents-'));
    writeFileSync(
      join(agents, 'alpha.ts'),
      fixtureAgentSource('alpha', {
        routing: { tier: 'frontier', effort: 'high' },
      }),
    );
    const plugin: ProjectablePlugin = {
      name: 'unreadable-settings-fixture',
      manifest: FIXTURE_MANIFEST,
      agents,
    };
    return runInstall({
      harness: 'omp',
      home,
      cwd: join(root, 'cwd'),
      canon: plugin as never,
      ...extra,
    });
  };

  it('completes with a warning naming the file for each host-settings step, and leaves the file alone', async () => {
    mkdirSync(config(), { recursive: true });
    expect(
      await install({
        modelRoles: 'frontier=openai/picked',
        agentStatus: 'show',
      }),
    ).toBe(0);
    expect(statSync(config()).isDirectory()).toBe(true);
    expect(readdirSync(dirname(config()))).toEqual(['config.yml']);
    expect(out).toMatch(
      new RegExp(`did not bind frontier in ${config()}: .*EISDIR`),
    );
    expect(out).toMatch(new RegExp(`did not read ${config()}: .*EISDIR`));
    expect(existsSync(join(home, '.cratylus/omp/installation.json'))).toBe(
      true,
    );
  });

  it('completes the same where nothing is asked to be bound', async () => {
    mkdirSync(config(), { recursive: true });
    expect(await install()).toBe(0);
    expect(statSync(config()).isDirectory()).toBe(true);
    expect(out).toMatch(new RegExp(`did not read ${config()}: .*EISDIR`));
    expect(existsSync(join(home, '.cratylus/omp/installation.json'))).toBe(
      true,
    );
  });
});
