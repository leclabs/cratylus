import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { expect, it, onTestFinished } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';
import { onTerminal } from '../terminal.js';
import { parseYaml } from '../yaml.js';
import { uninstall } from './fixture.js';

const setting = 'task.maxRecursionDepth';

function emptyHome(): Host {
  const h = host();
  onTestFinished(() => h.dispose());
  rmSync(h.home, { recursive: true, force: true });
  mkdirSync(h.home);
  return h;
}

function seed(file: string, depth?: number): string {
  const yaml =
    depth === undefined
      ? 'theme: fixture\n'
      : `task:\n  maxRecursionDepth: ${depth}\n`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, yaml);
  return yaml;
}

async function install(h: Host, scope: 'user' | 'project', dry = false) {
  const result = await onTerminal(
    `cratylus install --harness omp --scope ${scope} --yes${dry ? ' --dry-run' : ''}`,
    h,
  );
  const said = stripVTControlCharacters(result.stdout);
  expect(result.code, said).toBe(0);
  return said;
}

function expectEdit(said: string, prefix: string, file: string, old: string) {
  const line = said.split('\n').find((line) => line.includes(setting)) ?? '';
  expect(line, said).toContain(`${prefix} ${file}: ${setting}`);
  expect(line).toContain(`raised from ${old} to 2`);
}

it('delivery/dispatch-depth: install raises a short dispatch depth', async () => {
  for (const depth of [1, undefined]) {
    const h = emptyHome();
    const config = join(h.home, '.omp/agent/config.yml');
    const before = seed(config, depth);
    const old = depth === undefined ? "omp's default 1" : String(depth);

    const preview = await install(h, 'user', true);
    expect(readFileSync(config, 'utf8')).toBe(before);

    const said = await install(h, 'user');
    expect(parseYaml(readFileSync(config, 'utf8')), said).toMatchObject({
      task: { maxRecursionDepth: 2 },
    });
    expectEdit(said, 'edited', config, old);
    expectEdit(preview, 'would edit', config, old);
  }
});

it('delivery/dispatch-depth: install keeps a sufficient dispatch depth', async () => {
  for (const depth of [3, 2, -2]) {
    const h = emptyHome();
    const config = join(h.home, '.omp/agent/config.yml');
    const before = seed(config, depth);

    const said = await install(h, 'user');
    expect(readFileSync(config, 'utf8'), said).toBe(before);
    expect(said).not.toContain(setting);
  }
});

it('delivery/dispatch-depth: a project installation names a short dispatch depth', async () => {
  const h = emptyHome();
  const user = join(h.home, '.omp/agent/config.yml');
  const project = join(h.cwd, '.omp/config.yml');
  const userBefore = seed(user, 3);
  const projectBefore = seed(project, 1);

  const said = await install(h, 'project');
  expect(readFileSync(user, 'utf8'), said).toBe(userBefore);
  expect(readFileSync(project, 'utf8'), said).toBe(projectBefore);
  const next = said.split(/^[ \t]*next:[ \t\r]*$/m)[1] ?? '';
  const step = next.split('\n').find((line) => line.includes(setting)) ?? '';
  expect(step, said).toContain(project);
  expect(step).toMatch(/\b1\b/);
  expect(step).toMatch(/\bto 2\b/);
});

it('uninstall leaves the dispatch depth as it stands', async () => {
  const h = emptyHome();
  const config = join(h.home, '.omp/agent/config.yml');
  seed(config, 1);
  const raisedBy = async () => {
    const said = await install(h, 'user');
    expectEdit(said, 'edited', config, '1');
  };

  // Raised by the install, kept as it stands by the uninstall.
  await raisedBy();
  expect(parseYaml(readFileSync(config, 'utf8'))).toMatchObject({
    task: { maxRecursionDepth: 2 },
  });
  success(uninstall(h));
  expect(parseYaml(readFileSync(config, 'utf8'))).toMatchObject({
    task: { maxRecursionDepth: 2 },
  });

  // Set by hand after the install: the owner's value stands.
  seed(config, 1);
  await raisedBy();
  writeFileSync(config, 'task:\n  maxRecursionDepth: 5\n');
  success(uninstall(h));
  expect(parseYaml(readFileSync(config, 'utf8'))).toMatchObject({
    task: { maxRecursionDepth: 5 },
  });
});
