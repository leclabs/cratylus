import { readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { files, host, success } from '../capability-port/fixture.js';

const model = fileURLToPath(
  new URL('../../../../design/model', import.meta.url),
);

const ruleBindings = [
  ['green-field', 'behaviour-driven-development/green-field'],
  ...[
    'cratylic-context-design',
    'maxim-of-quantity',
    'single-source-of-truth',
    'living-documentation',
    'technical-register',
    'affirmative-instruction',
    'right-altitude',
    'context-sharing',
    'progressive-disclosure',
    'provenance',
  ].map(
    (term) =>
      [`context-engineering-${term}`, `context-engineering/${term}`] as const,
  ),
] as const;

const analysts = ['business-analyst', 'kino', 'mav', 'nico'] as const;
const profileBindings = [
  [analysts, 'procedure', 'context-engineering', 'cratylic-context-design'],
  [analysts, 'stance', 'context-engineering', 'cratylism'],
  [analysts, 'stance', 'behaviour-driven-development', 'green-field'],
  [
    [...analysts, 'tech-lead'],
    'stance',
    'behaviour-driven-development',
    'tailoring',
  ],
  [['tech-lead'], 'assignment', 'behaviour-driven-development', 'user-story'],
  [analysts, 'deliverable', 'behaviour-driven-development', 'backbrief'],
  [analysts, 'memory', 'behaviour-driven-development', 'issue-tracker'],
  [
    [...analysts, 'code-reviewer', 'tech-lead', 'test-engineer'],
    'memory',
    'design',
    'domain-model',
  ],
  [analysts, 'memory', 'design', 'user-experience'],
  [['tech-lead'], 'memory', 'design', 'architecture'],
  [['tech-lead'], 'memory', 'design', 'architecture-decision-record'],
  [['tech-lead'], 'procedure', 'design', 'architecture-decision-record'],
] as const;

// RAPID slot names are decision classes; only these carry model concepts.
const slotBindings: Record<string, string> = {
  'sign-off': 'behaviour-driven-development/sign-off',
};

function records() {
  return files(model)
    .filter(
      (file) =>
        dirname(file) !== model &&
        file.endsWith('.md') &&
        basename(file) !== 'context.md',
    )
    .map((file) => {
      const heading = /^# (.+)\r?\n([\s\S]*)/m.exec(readFileSync(file, 'utf8'));
      const name = heading?.[1]?.trim();
      const definition = heading?.[2]
        ?.split(/^##/m, 1)[0]
        ?.split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .join(' ');
      if (!name || !definition)
        throw new Error(`Expected a heading and definition in ${file}`);
      const term = basename(file, '.md');
      return {
        id: `${basename(dirname(file))}/${term}`,
        term,
        name,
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
  const statementsById = new Map<string, string>();
  const definitions = new Map<string, string>();
  const definitionsById = new Map<string, string>();
  for (const { id, term, name, definition } of concepts) {
    const text = clause(definition, nameWords);
    const title = name.charAt(0).toUpperCase() + name.slice(1);
    const statement = `${title}: ${text}.`;
    statements.set(name.toLowerCase(), statement);
    statementsById.set(id, statement);
    definitions.set(term, text);
    definitionsById.set(id, text);
  }

  const h = host();
  try {
    success(h.install);
    const offered = `${h.install.stdout}\n${h.install.stderr}`;
    const rulesets = /\(rulesets: ([^)]+)\)/.exec(offered)?.[1];
    expect(rulesets, 'install offers its rulesets').toBeDefined();
    success(h.command(['install', '--harness', 'omp', '--rules', rulesets!]));

    const installed = join(h.home, '.cratylus/omp');
    const installedStatements = new Map<string, string>();
    for (const file of files(join(installed, 'rules'))) {
      if (!file.endsWith('.md')) continue;
      const statement = markdownBody(file).split(' Why: ', 1)[0]!;
      installedStatements.set(basename(file, '.md'), statement);
      const name = statement.split(':', 1)[0]!.toLowerCase();
      const expected = statements.get(name);
      if (expected === undefined) continue;
      expect.soft(statement, relative(installed, file)).toBe(expected);
    }
    for (const [rule, id] of ruleBindings) {
      const expected = statementsById.get(id);
      expect.soft(expected, `record ${id}`).toBeDefined();
      expect
        .soft(installedStatements.get(rule), `rules/${rule}.md`)
        .toBe(expected);
    }

    const installedValues = new Map<string, string>();
    const matchedSlots = new Set<string>();
    for (const file of files(join(installed, 'agents'))) {
      if (!file.endsWith('.md')) continue;
      const agent = basename(file, '.md');
      let factor = '';
      for (const line of markdownBody(file).split(/\r?\n/)) {
        if (line.startsWith('#')) {
          factor = /^### ([\w-]+)(?: \(.+\))?$/.exec(line)?.[1] ?? '';
          continue;
        }
        const entry =
          /^- (?:([\w-]+)(?: \((.*)\))?: )?\*\*([^*]+)\*\*(.*)$/.exec(line);
        if (!entry) continue;
        const [, slot, slotText, term = '', value = ''] = entry;
        if (slot !== undefined) {
          const id = slotBindings[slot];
          if (id !== undefined) {
            matchedSlots.add(slot);
            expect
              .soft(slotText, `${relative(installed, file)}: ${slot} slot`)
              .toBe(definitionsById.get(id));
          }
        }
        const definition = definitions.get(term);
        if (definition === undefined) continue;
        const text = value
          .replace(/ \(fixed\)$/, '')
          .replace(/^ \(.*?\)(?= — |$)/, '');
        const binding = `${agent}/${factor}/${term}`;
        installedValues.set(binding, text);
        expect.soft(text, binding).toBe(` — ${definition}`);
      }
    }
    for (const [slot, id] of Object.entries(slotBindings)) {
      expect.soft(definitionsById.get(id), `record ${id}`).toBeDefined();
      expect.soft(matchedSlots, 'installed profile slots').toContain(slot);
    }
    for (const [agents, factor, context, term] of profileBindings) {
      const id = `${context}/${term}`;
      const expected = definitionsById.get(id);
      expect.soft(expected, `record ${id}`).toBeDefined();
      for (const agent of agents) {
        const binding = `${agent}/${factor}/${term}`;
        expect
          .soft(installedValues.get(binding), binding)
          .toBe(` — ${expected}`);
      }
    }
  } finally {
    h.dispose();
  }
});
