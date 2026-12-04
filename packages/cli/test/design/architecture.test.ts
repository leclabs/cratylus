import { afterEach, expect, it } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';
import { memoryOf } from '../memory.js';

let h: Host | undefined;
afterEach(() => {
  h?.dispose();
  h = undefined;
});

it('design/architecture: the tech lead holds the architecture and its decisions', () => {
  h = host();
  success(h.install);
  expect(memoryOf(h, 'tech-lead')).toEqual(
    expect.arrayContaining([
      'domain-model (design/model/)',
      'architecture',
      'architecture-decision-record',
    ]),
  );
});
