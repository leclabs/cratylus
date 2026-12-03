import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, it } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';

let h: Host | undefined;
afterEach(() => {
  h?.dispose();
  h = undefined;
});

it("behaviour-driven-development/integration-branch: integrates into the remote's default branch unless the project's context names another", () => {
  h = host();
  success(
    h.command(['install', '--harness', 'omp', '--rules', 'integration-branch']),
  );
  const rules = join(h.home, '.cratylus/omp/rules');
  expect(readdirSync(rules)).toEqual(['integration-branch.md']);
  const text = readFileSync(join(rules, 'integration-branch.md'), 'utf8');
  expect(text.replace(/^---\n[\s\S]*?\n---\n/, '').trim()).toBe(
    "The integration branch is the remote's default branch, unless the project's context names another; with neither, it is escalated to the product owner.",
  );
});
