// The assignment forms an installed session shows, read from the installed extension and
// the installed agents' declarations.
import { join } from 'node:path';
import { Ajv, type AnySchema } from 'ajv';
import { afterEach, expect, it } from 'vitest';
import { type Host, host, success } from '../capability-port/fixture.js';
import {
  type LoadedExtension,
  declaration,
  load,
  outputValidator,
} from '../typed-handoff/binding/fixture.js';

let h: (Host & { extension: string }) | undefined;
let running: LoadedExtension | undefined;
afterEach(() => {
  running?.restore();
  running = undefined;
  h?.dispose();
  h = undefined;
});

/** cratylus installed, and the Assignment forms section its extension shows a session. */
async function installedForms() {
  const installed = host();
  h = {
    ...installed,
    extension: join(installed.home, '.cratylus/omp/extensions/cratylus.ts'),
  };
  success(installed.install);
  running = await load(h);
  const answer = await running.fire('before_agent_start', { systemPrompt: [] });
  const prompt =
    (answer?.systemPrompt as string[] | undefined)?.join('\n') ?? '';
  const forms = /(?:^|\n)(# Assignment forms\n[\s\S]*?)(?=\n# |$)/.exec(
    prompt,
  )?.[1];
  expect(forms, 'a session shows the Assignment forms').toBeDefined();
  return forms!;
}

/** The form of `agent` within the section: its head line and every line nested under it. */
const formOf = (forms: string, agent: string) =>
  new RegExp(`(?:^|\\n)(- ${agent}:[\\s\\S]*?)(?=\\n- |$)`).exec(forms)?.[1];

/** The alternatives of an agent's form, keyed by their number: each its description line and its fields. */
const alternativesOf = (form: string) =>
  [...form.matchAll(/\n {2}\d+\.([^\n]*)((?:\n {3,}[^\n]*)*)/g)].map((m) => ({
    description: m[1]!.trim(),
    fields: [...m[2]!.matchAll(/^ {4}- `(\w+)` \(([^)]*)\)/gm)].map((f) => ({
      name: f[1]!,
      required: f[2]!.endsWith('required'),
    })),
  }));

it('agent-design/assignment-form: the assignment forms leave prose the default', async () => {
  const forms = await installedForms();
  expect(forms).toMatch(
    /^# Assignment forms\n\nThe product owner's prose is every agent's default assignment\. A dispatch engages an agent's practice by giving its assignment in its task text in one of its forms:\n\n- /,
  );
  const heads = forms.split('\n').filter((line) => line.startsWith('- '));
  expect(
    heads.map((line) => /^- ([\w-]+):/.exec(line)?.[1]),
    'each agent that takes a typed assignment has its form',
  ).toEqual(
    expect.arrayContaining([
      'code-reviewer',
      'software-engineer',
      'tech-lead',
      'test-engineer',
    ]),
  );
  for (const head of heads)
    expect
      .soft(head, 'a form is one way to give an assignment, not the way')
      .toMatch(
        /^- [\w-]+: one fenced code block with info string `assignment` holding one JSON object(?::|, in any one of these forms:)$/,
      );
  // A user story given to the tech lead engages behaviour-driven development.
  const lead = alternativesOf(formOf(forms, 'tech-lead') ?? '');
  expect(lead.map((a) => a.description)).toContain(
    'A user story, engaging behaviour-driven development.',
  );
});

it('agent-design/assignment-form: the test engineer tests work without a story', async () => {
  const forms = await installedForms();
  const form = formOf(forms, 'test-engineer');
  expect(form, 'the test engineer has an assignment form').toBeDefined();
  expect(form!.split('\n')[0]).toBe(
    '- test-engineer: one fenced code block with info string `assignment` holding one JSON object, in any one of these forms:',
  );
  const alternatives = alternativesOf(form!);
  const required = (a: (typeof alternatives)[number]) =>
    a.fields.filter((f) => f.required).map((f) => f.name);

  // A realization to test, with no user story.
  const realization = alternatives.find((a) =>
    a.fields.some((f) => f.name === 'realization'),
  );
  expect(realization, 'a form takes a realization to test').toBeDefined();
  expect(realization!.description).toBe(
    'A realization to test, with no user story.',
  );
  expect(required(realization!)).toEqual(
    expect.arrayContaining(['realization', 'done']),
  );
  expect(
    realization!.fields.map((f) => f.name),
    'the realization is tested without a user story',
  ).not.toContain('story');

  // A user story's examples, which engage behaviour-driven development.
  const examples = alternatives.find((a) =>
    a.fields.some((f) => f.name === 'examples'),
  );
  expect(examples, "a form takes a user story's examples").toBeDefined();
  expect(examples!.description).toBe(
    "A user story's examples, engaging behaviour-driven development.",
  );
  expect(required(examples!)).toEqual(
    expect.arrayContaining(['story', 'examples']),
  );

  // The installed assignment schema the forms are read from takes either, and only either.
  const accepts = new Ajv({ strict: false }).compile(
    declaration(h!, 'test-engineer').frontmatter.assignment as AnySchema,
  );
  for (const given of [
    { realization: 'feature/film', done: 'An approval is recorded.' },
    { story: 'film', examples: ['film-production/approval'] },
  ])
    expect.soft(accepts(given), JSON.stringify(accepts.errors)).toBe(true);
  expect
    .soft(
      accepts({ done: 'An approval is recorded.' }),
      'a realization names what it tests',
    )
    .toBe(false);
  expect
    .soft(
      accepts({ story: 'film', examples: [] }),
      'a user story gives its examples',
    )
    .toBe(false);

  // Its acceptance tests come back without a user story where it was given none.
  const deliverable = outputValidator(h!, 'test-engineer');
  expect(
    deliverable({
      tests: [
        { test: 'film.test.ts, "an approval is recorded"', passes: true },
      ],
    }),
    JSON.stringify(deliverable.errors),
  ).toBe(true);
});
