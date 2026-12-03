import { readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { files, host, success } from '../capability-port/fixture.js';

const model = fileURLToPath(
  new URL('../../../../design/model', import.meta.url),
);

function records() {
  return files(model)
    .filter(
      (file) =>
        dirname(file) !== model &&
        file.endsWith('.md') &&
        basename(file) !== 'context.md',
    )
    .map((file) => {
      const [heading, definition] = readFileSync(file, 'utf8')
        .trim()
        .split(/\r?\n\r?\n/, 2);
      if (!heading?.startsWith('# ') || !definition)
        throw new Error(`Expected a heading and definition in ${file}`);
      return {
        term: basename(file, '.md'),
        name: heading.slice(2),
        definition,
      };
    });
}

function clause(definition: string, nameWords: Set<string>) {
  const first = /^\p{L}+/u.exec(definition)?.[0];
  return first && (/^\p{Lu}{2,}$/u.test(first) || nameWords.has(first))
    ? definition
    : definition.charAt(0).toLowerCase() + definition.slice(1);
}

function markdownBody(file: string) {
  return readFileSync(file, 'utf8')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .trim();
}

it("context-engineering/single-source-of-truth: a concept's text in what cratylus installs is its record's", () => {
  const concepts = records();
  const nameWords = new Set(
    concepts.flatMap(({ name }) =>
      name.split(/\P{L}+/u).filter((word) => /^\p{Lu}/u.test(word)),
    ),
  );
  const statements = new Map<string, string>();
  const definitions = new Map<string, string>();
  for (const { term, name, definition } of concepts) {
    const text = clause(definition, nameWords);
    const title = name.charAt(0).toUpperCase() + name.slice(1);
    statements.set(name.toLowerCase(), `${title}: ${text}.`);
    definitions.set(term, text);
  }

  const h = host();
  try {
    success(h.install);
    const offered = `${h.install.stdout}\n${h.install.stderr}`;
    const rulesets = /\(rulesets: ([^)]+)\)/.exec(offered)?.[1];
    expect(rulesets, 'install offers its rulesets').toBeDefined();
    success(h.command(['install', '--harness', 'omp', '--rules', rulesets!]));

    const installed = join(h.home, '.cratylus/omp');
    const matchedRules = new Set<string>();
    for (const file of files(join(installed, 'rules'))) {
      if (!file.endsWith('.md')) continue;
      const statement = markdownBody(file).split(' Why: ', 1)[0]!;
      const name = statement.split(':', 1)[0]!.toLowerCase();
      const expected = statements.get(name);
      if (expected === undefined) continue;
      matchedRules.add(name);
      expect.soft(statement, relative(installed, file)).toBe(expected);
    }
    expect.soft(matchedRules).toContain('green-field');
    expect.soft(matchedRules).toContain('single source of truth');

    const analyst = join(installed, 'agents/business-analyst.md');
    const analystTerms = new Set<string>();
    for (const file of files(join(installed, 'agents'))) {
      if (!file.endsWith('.md')) continue;
      for (const line of markdownBody(file).split(/\r?\n/)) {
        const entry = /^- \*\*([^*]+)\*\*(?: \([^)]+\))?/.exec(line);
        if (!entry) continue;
        const [label, term = ''] = entry;
        const definition = definitions.get(term);
        if (definition === undefined) continue;
        if (file === analyst) analystTerms.add(term);
        expect
          .soft(
            line.slice(label.length),
            `${relative(installed, file)}: ${term}`,
          )
          .toBe(` — ${definition}`);
      }
    }
    expect
      .soft([...analystTerms])
      .toEqual(
        expect.arrayContaining(['green-field', 'backbrief', 'issue-tracker']),
      );
  } finally {
    h.dispose();
  }
});
