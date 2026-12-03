// The writer that raises a host's dispatch depth to the team's, and the reader that
// tells what a settings file sets. The writer edits the host-owned file as text: a
// setting short of the team's becomes exactly the team's and every other byte survives;
// a sufficient or unlimited one, and a file it cannot safely extend, are left as they are.

import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { load } from 'js-yaml';
import { afterEach, describe, expect, it } from 'vitest';
import { raiseDispatchDepth } from '../../src/deploy/dispatch-depth.js';
import { readDispatchDepth } from '../../src/deploy/read-settings.js';

const HOST = { setting: 'task.maxRecursionDepth', harnessDefault: 1 } as const;

const roots: string[] = [];
afterEach(() => {
  for (const r of roots) rmSync(r, { recursive: true, force: true });
  roots.length = 0;
});

/** A config file holding `text`; absent when `text` is undefined. */
function config(text?: string): string {
  const root = mkdtempSync(join(tmpdir(), 'dispatch-depth-'));
  roots.push(root);
  const file = join(root, 'agent', 'config.yml');
  if (text !== undefined) {
    writeFileSync(join(root, 'config.yml'), text);
    return join(root, 'config.yml');
  }
  return file;
}

const raise = (file: string, depth = 2, dry = false) =>
  raiseDispatchDepth(file, HOST, depth, { dry });

describe('raiseDispatchDepth on a YAML file', () => {
  it('replaces a short value in place, keeping its key, spacing and comment', () => {
    const file = config(
      '# mine\ntheme: dark\ntask:\n  isolation:   worktree\n  maxRecursionDepth:   1   # default\n  other: x\nmodelRoles:\n  default: a/b\n',
    );
    const result = raise(file);
    expect(result).toEqual({
      state: 'raised',
      path: file,
      from: 1,
      to: 2,
      wrote: true,
    });
    expect(readFileSync(file, 'utf8')).toBe(
      '# mine\ntheme: dark\ntask:\n  isolation:   worktree\n  maxRecursionDepth:   2   # default\n  other: x\nmodelRoles:\n  default: a/b\n',
    );
  });

  it('adds the child to a task block at the indent its children use, after the last of them', () => {
    const file = config(
      'task:\n    isolation: worktree\n    nested:\n        deep: 1\n\n# tail\nother: 1\n',
    );
    const result = raise(file);
    expect(result).toMatchObject({ state: 'raised', from: undefined });
    expect(readFileSync(file, 'utf8')).toBe(
      'task:\n    isolation: worktree\n    nested:\n        deep: 1\n    maxRecursionDepth: 2\n\n# tail\nother: 1\n',
    );
  });

  it('adds the child to a bare task key', () => {
    const file = config('theme: dark\ntask:\nother: 1\n');
    raise(file);
    expect(readFileSync(file, 'utf8')).toBe(
      'theme: dark\ntask:\n  maxRecursionDepth: 2\nother: 1\n',
    );
  });

  it('appends a task block where the file has none, keeping the file’s line endings', () => {
    const file = config('theme: dark\r\nmodelRoles:\r\n  default: a/b');
    raise(file);
    expect(readFileSync(file, 'utf8')).toBe(
      'theme: dark\r\nmodelRoles:\r\n  default: a/b\r\ntask:\r\n  maxRecursionDepth: 2\r\n',
    );
  });

  it('sets a null value where it stands', () => {
    const file = config('task:\n  maxRecursionDepth: # unset\n');
    expect(raise(file)).toMatchObject({ state: 'raised', from: undefined });
    expect(readFileSync(file, 'utf8')).toBe(
      'task:\n  maxRecursionDepth: 2 # unset\n',
    );
  });

  it('creates an absent file with its directory', () => {
    const file = config();
    expect(raise(file)).toMatchObject({
      state: 'raised',
      from: undefined,
      wrote: true,
    });
    expect(readFileSync(file, 'utf8')).toBe('task:\n  maxRecursionDepth: 2\n');
  });

  it('raises to exactly the team’s depth', () => {
    const file = config('task:\n  maxRecursionDepth: 2\n');
    raise(file, 4);
    expect(readFileSync(file, 'utf8')).toBe('task:\n  maxRecursionDepth: 4\n');
  });

  it('keeps a depth at the team’s or past it, and an unlimited one, byte for byte', () => {
    for (const held of ['2', '3', '-1']) {
      const text = `# c\ntask:\n  maxRecursionDepth: ${held}\n`;
      const file = config(text);
      expect(raise(file)).toEqual({
        state: 'kept',
        path: file,
        found: Number(held),
      });
      expect(readFileSync(file, 'utf8')).toBe(text);
    }
  });

  it('keeps an absent setting where the harness’s default reaches the team’s, creating nothing', () => {
    const file = config();
    expect(raiseDispatchDepth(file, HOST, 1)).toMatchObject({
      state: 'kept',
      found: 1,
    });
    expect(existsSync(file)).toBe(false);
  });

  it('keeps a sufficient depth in a file it could not extend', () => {
    const text = 'task: { maxRecursionDepth: 3 }\n';
    const file = config(text);
    expect(raise(file)).toMatchObject({ state: 'kept', found: 3 });
    expect(readFileSync(file, 'utf8')).toBe(text);
  });

  it('writes nothing under dry, and says what it would do', () => {
    const text = 'task:\n  maxRecursionDepth: 1\n';
    const file = config(text);
    expect(raise(file, 2, true)).toEqual({
      state: 'raised',
      path: file,
      from: 1,
      to: 2,
      wrote: false,
    });
    expect(readFileSync(file, 'utf8')).toBe(text);
    const absent = config();
    raise(absent, 2, true);
    expect(existsSync(absent)).toBe(false);
  });

  it.each([
    ['a flow mapping', 'task: { isolation: worktree }\n'],
    ['a scalar', 'task: off\n'],
    ['an anchor', 'task: &t\n  isolation: worktree\n'],
    ['an alias', 'base: &b\n  x: 1\ntask: *b\n'],
    ['a tag', 'task: !!map\n  x: 1\n'],
    ['a sequence', 'task:\n- a\n- b\n'],
    ['a sequence under the key', 'task:\n  - a\n  - b\n'],
    ['a top level that is no mapping', '- a\n- b\n'],
    ['a value that is no integer', 'task:\n  maxRecursionDepth: many\n'],
    ['a flow sequence value', 'task:\n  maxRecursionDepth: [1]\n'],
    ['a nested block value', 'task:\n  maxRecursionDepth:\n    x: 1\n'],
    ['inconsistent indentation', 'task:\n    a: 1\n  b: 2\n'],
  ])('refuses %s, writing nothing', (_name, text) => {
    const file = config(text);
    const result = raise(file);
    expect(result.state).toBe('refused');
    expect(readFileSync(file, 'utf8')).toBe(text);
  });

  it.each([
    ['a `...` document terminator', 'theme: dark\n...\n'],
    ['a second document', 'theme: dark\n---\nother: 1\n'],
    [
      'a leading `---` and a second document',
      '---\ntheme: dark\n---\nother: 1\n',
    ],
    [
      'a keep-chomping block scalar last in its mapping',
      'task:\n  note: |+\n    kept\n\n\nmodelRoles:\n  default: a/b\n',
    ],
    [
      'a keep-chomping block scalar last under the task block',
      'theme: dark\ntask:\n  isolation: worktree\n  note: |+\n    kept\n\n',
    ],
  ])(
    'refuses where the edit would change other settings or not be read: %s, writing nothing',
    (_name, text) => {
      const file = config(text);
      const result = raise(file);
      expect(result.state).toBe('refused');
      expect(result).toMatchObject({
        reason: expect.stringMatching(/change other settings or not be read/),
      });
      expect(readFileSync(file, 'utf8')).toBe(text);
      expect(raise(file, 2, true).state).toBe('refused');
    },
  );

  it('raises a setting added inside the document, before its `...` terminator', () => {
    const file = config('task:\n  isolation: worktree\n...\n');
    expect(raise(file).state).toBe('raised');
    expect(readFileSync(file, 'utf8')).toBe(
      'task:\n  isolation: worktree\n  maxRecursionDepth: 2\n...\n',
    );
  });

  it('raises where the edit leaves every other setting as read, a keep-chomping block scalar before it included', () => {
    const text = 'note: |+\n  kept\n\n\ntheme: dark\n';
    const file = config(text);
    expect(raise(file).state).toBe('raised');
    expect(load(readFileSync(file, 'utf8'))).toEqual({
      note: 'kept\n\n\n',
      theme: 'dark',
      task: { maxRecursionDepth: 2 },
    });
  });

  it('says the depth it raised from as the harness reads it, a merge key’s included', () => {
    const file = config(
      'base: &base\n  maxRecursionDepth: 0\ntask:\n  <<: *base\n',
    );
    expect(raise(file)).toMatchObject({ state: 'raised', from: 0, to: 2 });
    expect(readDispatchDepth(file, HOST.setting)).toBe(2);
  });

  it('refuses, with the error’s message, a config it cannot read', () => {
    const file = config('theme: dark\n');
    rmSync(file);
    mkdirSync(file);
    const result = raise(file);
    expect(result).toMatchObject({ state: 'refused', path: file });
    expect((result as { reason: string }).reason).toMatch(/EISDIR/);
  });

  it('refuses, with the error’s message, a config whose directory cannot be made', () => {
    const blocker = config('x\n');
    const file = join(blocker, 'agent', 'config.yml');
    const result = raise(file);
    expect(result).toMatchObject({ state: 'refused', path: file });
    expect((result as { reason: string }).reason).toMatch(/ENOTDIR/);
  });

  it.skipIf(process.getuid?.() === 0)(
    'refuses, with the error’s message, a config it cannot write',
    () => {
      const text = 'theme: dark\n';
      const file = config(text);
      chmodSync(file, 0o444);
      const result = raise(file);
      expect(result).toMatchObject({ state: 'refused', path: file });
      expect((result as { reason: string }).reason).toMatch(/EACCES|EPERM/);
      expect(readFileSync(file, 'utf8')).toBe(text);
    },
  );

  it.skipIf(process.getuid?.() === 0)(
    'leaves the original bytes, and no stray file, where the write fails',
    () => {
      const text = 'theme: dark\n';
      const file = config(text);
      const dir = join(file, '..');
      chmodSync(dir, 0o555);
      try {
        const result = raise(file);
        expect(result).toMatchObject({ state: 'refused', path: file });
        expect(readFileSync(file, 'utf8')).toBe(text);
        expect(readdirSync(dir)).toEqual(['config.yml']);
      } finally {
        chmodSync(dir, 0o755);
      }
    },
  );

  it('keeps a linked config linked, editing the file it resolves to', () => {
    const real = config('theme: dark\n');
    const link = join(real, '..', 'linked.yml');
    symlinkSync(real, link);
    expect(raise(link)).toMatchObject({ state: 'raised', from: undefined });
    expect(lstatSync(link).isSymbolicLink()).toBe(true);
    expect(readFileSync(real, 'utf8')).toBe(
      'theme: dark\ntask:\n  maxRecursionDepth: 2\n',
    );
  });

  it('refuses a link that resolves to nothing, leaving it a link', () => {
    const root = mkdtempSync(join(tmpdir(), 'dispatch-depth-'));
    roots.push(root);
    const link = join(root, 'config.yml');
    symlinkSync(join(root, 'elsewhere.yml'), link);
    expect(raise(link)).toMatchObject({ state: 'refused', path: link });
    expect(lstatSync(link).isSymbolicLink()).toBe(true);
    expect(existsSync(join(root, 'elsewhere.yml'))).toBe(false);
  });

  it('refuses where an entry holds its temporary name, leaving that entry as it was', () => {
    const text = 'theme: dark\n';
    const file = config(text);
    const leftover = join(file, '..', `.config.yml.${process.pid}.cratylus`);
    writeFileSync(leftover, 'not mine\n');
    expect(raise(file)).toMatchObject({
      state: 'refused',
      path: file,
      reason: expect.stringMatching(/EEXIST/),
    });
    expect(readFileSync(leftover, 'utf8')).toBe('not mine\n');
    expect(readFileSync(file, 'utf8')).toBe(text);
  });

  it.each([0o666, 0o600])(
    'keeps the file’s mode %o, whatever the process’s umask would give a new file',
    (mode) => {
      const file = config('theme: dark\n');
      chmodSync(file, mode);
      expect(raise(file).state).toBe('raised');
      expect(statSync(file).mode & 0o7777).toBe(mode);
    },
  );
});

describe('raiseDispatchDepth on a JSON document', () => {
  it('sets the child in the layout the document had, keeping key order', () => {
    const doc = { theme: 'dark', task: { isolation: 'worktree' }, z: [1] };
    const file = config(`${JSON.stringify(doc, null, 2)}\n`);
    expect(raise(file)).toMatchObject({ state: 'raised', from: undefined });
    expect(readFileSync(file, 'utf8')).toBe(
      `${JSON.stringify({ ...doc, task: { isolation: 'worktree', maxRecursionDepth: 2 } }, null, 2)}\n`,
    );
  });

  it('replaces a short value, and adds a task object where there is none', () => {
    const short = config(
      `${JSON.stringify({ task: { maxRecursionDepth: 1 } })}\n`,
    );
    expect(raise(short)).toMatchObject({ state: 'raised', from: 1 });
    expect(readFileSync(short, 'utf8')).toBe(
      `${JSON.stringify({ task: { maxRecursionDepth: 2 } })}\n`,
    );
    const none = config(`${JSON.stringify({ theme: 'dark' }, null, '\t')}`);
    raise(none);
    expect(readFileSync(none, 'utf8')).toBe(
      JSON.stringify(
        { theme: 'dark', task: { maxRecursionDepth: 2 } },
        null,
        '\t',
      ),
    );
  });

  it('keeps a sufficient depth', () => {
    const text = `${JSON.stringify({ task: { maxRecursionDepth: 5 } }, null, 2)}\n`;
    const file = config(text);
    expect(raise(file)).toMatchObject({ state: 'kept', found: 5 });
    expect(readFileSync(file, 'utf8')).toBe(text);
  });

  it('refuses a layout that writing it back would change, and a task that is no mapping', () => {
    const odd = '{"task":{"maxRecursionDepth":1},\n "x":1}\n';
    const a = config(odd);
    expect(raise(a).state).toBe('refused');
    expect(readFileSync(a, 'utf8')).toBe(odd);
    const text = `${JSON.stringify({ task: 'off' })}\n`;
    const b = config(text);
    expect(raise(b).state).toBe('refused');
    expect(readFileSync(b, 'utf8')).toBe(text);
    const c = config('{ not json: 1 }\n');
    expect(raise(c).state).toBe('refused');
  });
});

describe('readDispatchDepth', () => {
  const SETTING = HOST.setting;

  it('reads the integer a settings file sets, in any layout the harness reads', () => {
    expect(
      readDispatchDepth(config('task:\n  maxRecursionDepth: 3\n'), SETTING),
    ).toBe(3);
    expect(
      readDispatchDepth(config('task: { maxRecursionDepth: -1 }\n'), SETTING),
    ).toBe(-1);
    expect(
      readDispatchDepth(config('{"task":{"maxRecursionDepth":2}}\n'), SETTING),
    ).toBe(2);
  });

  it('reads none where the file is absent, unparseable, or does not set an integer', () => {
    expect(readDispatchDepth(config(), SETTING)).toBeUndefined();
    expect(readDispatchDepth(config(': : :\n\t['), SETTING)).toBeUndefined();
    expect(readDispatchDepth(config('- a\n'), SETTING)).toBeUndefined();
    expect(readDispatchDepth(config('theme: dark\n'), SETTING)).toBeUndefined();
    expect(readDispatchDepth(config('task: off\n'), SETTING)).toBeUndefined();
    expect(
      readDispatchDepth(config('task:\n  maxRecursionDepth:\n'), SETTING),
    ).toBeUndefined();
    expect(
      readDispatchDepth(config('task:\n  maxRecursionDepth: "2"\n'), SETTING),
    ).toBeUndefined();
    expect(
      readDispatchDepth(config('task:\n  maxRecursionDepth: 1.5\n'), SETTING),
    ).toBeUndefined();
  });
});
