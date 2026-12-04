// The behaviour-driven-development rule as install places it, against the user story's record.
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, expect, it } from 'vitest';
import { type Host, files, host, success } from '../capability-port/fixture.js';
import { parseYaml } from '../yaml.js';

const record = fileURLToPath(
  new URL(
    '../../../../design/model/behaviour-driven-development/user-story.md',
    import.meta.url,
  ),
);

let h: Host | undefined;
afterEach(() => {
  h?.dispose();
  h = undefined;
});

it('behaviour-driven-development/user-story: the rule states what engages behaviour-driven development', () => {
  h = host();
  const offered = success(h.install) + h.install.stderr;
  const rulesets = /rulesets: ([^)]+)\)/.exec(offered)?.[1]?.split(', ');
  expect(rulesets, 'install offers its rulesets').toContain(
    'behaviour-driven-development',
  );
  success(
    h.command(['install', '--harness', 'omp', '--rules', rulesets!.join(',')]),
  );

  // The rule states the user story's record: its Cratylic name and its precising definition.
  const [, name, definition] = /^# (.+)\n\n(.+)\n/.exec(
    readFileSync(record, 'utf8'),
  )!;
  const statement = `${name![0]!.toUpperCase()}${name!.slice(1)}: ${definition![0]!.toLowerCase()}${definition!.slice(1)}.`;
  expect(statement).toBe(
    'User story: free-form and unestimated; with its examples, it engages behaviour-driven development.',
  );
  const rules = join(h.home, '.cratylus/omp/rules');
  expect(readdirSync(rules)).toContain('behaviour-driven-development.md');
  const text = readFileSync(
    join(rules, 'behaviour-driven-development.md'),
    'utf8',
  );
  const front = /^---\n([\s\S]*?)\n---\n/.exec(text);
  expect(front, 'the rule has rule front-matter').not.toBeNull();
  expect(parseYaml(front![1]!)).toEqual({
    description:
      'A user story with its examples engages behaviour-driven development.',
    alwaysApply: true,
  });
  expect(text.slice(front![0].length).trim()).toBe(statement);

  // No installed rule, agent or extension states that a project practises it.
  const installed = join(h.home, '.cratylus/omp');
  const practising = files(installed)
    .filter(
      (path) => !relative(installed, path).split('/').includes('node_modules'),
    )
    .filter((path) => /\bpractis(?:es|ing)\b/i.test(readFileSync(path, 'utf8')))
    .map((path) => relative(installed, path));
  expect(practising).toEqual([]);
});
