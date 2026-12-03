import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, it } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';

let h: Host | undefined;
afterEach(() => {
  h?.dispose();
  h = undefined;
});

it("behaviour-driven-development/issue-tracker: the business analyst remembers in the project's issue tracker", () => {
  h = host();
  success(h.install);
  const lines = readFileSync(
    join(h.home, '.cratylus/omp/agents/business-analyst.md'),
    'utf8',
  ).split('\n');
  const start = lines.indexOf('### memory') + 1;
  expect(start, 'the definition has a memory section').toBeGreaterThan(0);
  const end = lines.findIndex((l, i) => i >= start && /^#{1,3} /.test(l));
  const memory = lines
    .slice(start, end === -1 ? undefined : end)
    .filter((l) => l.startsWith('- '))
    .map((l) => l.split(' — ', 1)[0]);
  expect(memory).toEqual([
    '- **domain-model** (design/model/)',
    '- **issue-tracker**',
  ]);
});
