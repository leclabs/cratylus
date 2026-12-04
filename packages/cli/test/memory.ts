import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect } from 'vitest';
import type { Host } from './capability-port/fixture.js';

/** The entries of an installed agent's memory, each its term and any note, as
 *  `domain-model (design/model/)` or `issue-tracker`. */
export function memoryOf(h: Host, agent: string): string[] {
  const lines = readFileSync(
    join(h.home, `.cratylus/omp/agents/${agent}.md`),
    'utf8',
  ).split('\n');
  const start = lines.indexOf('### memory') + 1;
  expect(start, `${agent}'s definition has a memory section`).toBeGreaterThan(
    0,
  );
  const end = lines.findIndex((l, i) => i >= start && /^#{1,3} /.test(l));
  const entries: string[] = [];
  for (const line of lines.slice(start, end === -1 ? undefined : end)) {
    const entry = /^- \*\*([^*]+)\*\*( \([^)]*\))?/.exec(line);
    if (entry) entries.push(`${entry[1]}${entry[2] ?? ''}`);
  }
  return entries;
}
