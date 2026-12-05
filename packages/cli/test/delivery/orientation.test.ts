// The bare command's orientation, from the built command.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

const bin = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../dist/cratylus.js',
);
const purposeRecord = fileURLToPath(
  new URL('../../../../design/model/purpose.md', import.meta.url),
);

it('delivery/orientation: starts with the business analyst', () => {
  expect(existsSync(bin), `${bin} is built`).toBe(true);
  const scratch = mkdtempSync(join(tmpdir(), 'orientation-'));
  try {
    const r = spawnSync(process.execPath, [bin], {
      cwd: scratch,
      encoding: 'utf8',
      timeout: 30_000,
    });
    if (r.error) throw r.error;
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(
      /\bstart\b[^\n]*`?omp --agent business-analyst`?/i,
    );
    expect(
      [...r.stdout.matchAll(/omp --agent ([\w-]+)/g)].map((m) => m[1]),
      'no other agent is named to start with',
    ).toEqual(['business-analyst']);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
});

it('delivery/orientation: the orientation states the purpose as purpose.md holds it', () => {
  expect(existsSync(bin), `${bin} is built`).toBe(true);
  const scratch = mkdtempSync(join(tmpdir(), 'orientation-'));
  try {
    // Each session's orientation is the one `--explain` gives.
    const r = spawnSync(process.execPath, [bin, '--explain'], {
      cwd: scratch,
      encoding: 'utf8',
      timeout: 30_000,
    });
    if (r.error) throw r.error;
    expect(r.status, r.stderr).toBe(0);
    const { name, purpose, orientation } = JSON.parse(r.stdout) as {
      name: string;
      purpose: string;
      orientation: string;
    };
    // purpose.md's paragraph, its leading `Cratylus` the command's name.
    const held = readFileSync(purposeRecord, 'utf8')
      .replace(/^# Purpose\n/, '')
      .trim();
    expect(held, 'purpose.md holds one paragraph').not.toMatch(/\n/);
    const stated = held.replace(/^Cratylus\b/, name);
    expect(purpose).toBe(stated);
    expect(orientation.split('\n')[0]).toBe(stated);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
});
