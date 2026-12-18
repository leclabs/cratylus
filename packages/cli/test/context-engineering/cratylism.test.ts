import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { beforeAll, expect, it } from 'vitest';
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

let communicationStyles: { agent: string; sections: string[] }[];

beforeAll(() => {
  const h = host();
  try {
    success(h.install);
    const agents = join(h.home, '.cratylus/omp/agents');
    const definitions = files(agents).filter((file) => file.endsWith('.md'));
    communicationStyles = definitions.map((file) => ({
      agent: relative(agents, file),
      sections: readFileSync(file, 'utf8')
        .split(/(?=^#{1,3} )/m)
        .filter((section) => /^### communication-style\r?\n/.test(section)),
    }));
    expect(communicationStyles.map(({ agent }) => agent)).toEqual(
      expect.arrayContaining(installedAgents.map((agent) => `${agent}.md`)),
    );
  } finally {
    h.dispose();
  }
});

it("context-engineering/cratylism: every agent's register is cratylic", () => {
  const definition =
    /^# cratylism\r?\n\r?\n([\s\S]+?)\r?\n\r?\n## Examples$/m.exec(
      readFileSync(record, 'utf8'),
    )?.[1];
  if (!definition) throw new Error('Expected the cratylism record definition');
  const clause = definition.charAt(0).toLowerCase() + definition.slice(1);

  for (const { agent, sections } of communicationStyles) {
    const registers = sections
      .flatMap((section) => section.split(/\r?\n/))
      .filter((line) => line.startsWith('- register:'));
    expect
      .soft(registers, agent)
      .toEqual([`- register: **cratylic** — ${clause}`]);
  }
});

it('context-engineering/cratylism: no profile asks for a rationale of its own', () => {
  for (const { agent, sections } of communicationStyles) {
    expect.soft(sections, `${agent} communication-style`).not.toHaveLength(0);

    const rationale = sections
      .flatMap((section) => section.split(/\r?\n/))
      .filter((line) =>
        /^- rationale|\b(?:decision-rationale|answer-only)\b/.test(line),
      );
    expect.soft(rationale, agent).toEqual([]);
  }
});
