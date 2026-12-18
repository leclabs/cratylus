import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { expect, it } from 'vitest';
import { files, host, success } from '../capability-port/fixture.js';

const record = new URL(
  '../../../../design/model/context-engineering/cratylism.md',
  import.meta.url,
);
const installedAgents = [
  'business-analyst',
  'code-reviewer',
  'software-engineer',
  'tech-lead',
  'test-engineer',
  'kino',
  'mav',
  'nico',
];

it("context-engineering/cratylism: every agent's register is cratylic", () => {
  const definition =
    /^# cratylism\r?\n\r?\n([\s\S]+?)\r?\n\r?\n## Examples$/m.exec(
      readFileSync(record, 'utf8'),
    )?.[1];
  if (!definition) throw new Error('Expected the cratylism record definition');
  const clause = definition.charAt(0).toLowerCase() + definition.slice(1);

  const h = host();
  try {
    success(h.install);
    const agents = join(h.home, '.cratylus/omp/agents');
    const definitions = files(agents).filter((file) => file.endsWith('.md'));
    expect(definitions.map((file) => relative(agents, file))).toEqual(
      expect.arrayContaining(installedAgents.map((agent) => `${agent}.md`)),
    );
    for (const file of definitions) {
      const registers = readFileSync(file, 'utf8')
        .split(/(?=^#{1,3} )/m)
        .filter((section) => /^### communication-style\r?\n/.test(section))
        .flatMap((section) =>
          section
            .split(/\r?\n/)
            .filter((line) => line.startsWith('- register:')),
        );
      expect
        .soft(registers, relative(agents, file))
        .toEqual([`- register: **cratylic** — ${clause}`]);
    }
  } finally {
    h.dispose();
  }
});
