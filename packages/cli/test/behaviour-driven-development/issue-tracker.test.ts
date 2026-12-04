import { afterEach, expect, it } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';
import { memoryOf } from '../memory.js';

let h: Host | undefined;
afterEach(() => {
  h?.dispose();
  h = undefined;
});

it("behaviour-driven-development/issue-tracker: the business analyst remembers in the project's issue tracker", () => {
  h = host();
  success(h.install);
  expect(memoryOf(h, 'business-analyst')).toEqual(
    expect.arrayContaining(['domain-model (design/model/)', 'issue-tracker']),
  );
});
