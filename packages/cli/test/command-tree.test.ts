// THE COMMAND TREE — one program whose help lists everything it has, whose README
// reference is that help once, and which refuses a word it does not know in one line.
//
// The program is built in-process and driven the way the bin is: words in, stdout,
// stderr and the exit code out. What the help lists is the one source the README is
// held to, so a command or verb added without its README entry, documented twice, or
// documented after it was removed is red here.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIENTATION, PURPOSE } from '@cratylus/runtime';
import { CLI_BIN } from '@cratylus/runtime/bin-name';
import { CAPABILITIES } from '@cratylus/runtime/capability';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commandLine, main } from '../src/cratylus.js';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  readFileSync(join(packageRoot, 'package.json'), 'utf8'),
) as { version: string; description: string };
const readme = readFileSync(join(packageRoot, 'README.md'), 'utf8');
const rootReadme = readFileSync(
  join(packageRoot, '..', '..', 'README.md'),
  'utf8',
);

/** The projector's commands, which the help lists first. */
const COMMANDS = ['install', 'uninstall'] as const;

interface Ran {
  readonly code: number;
  readonly out: string;
  readonly err: string;
}

/** Run the command line on `words`: what it printed to each stream, and its exit code. */
async function run(...words: string[]): Promise<Ran> {
  const out: string[] = [];
  const err: string[] = [];
  const write = (into: string[]) => (chunk: string | Uint8Array) => {
    into.push(String(chunk));
    return true;
  };
  vi.spyOn(process.stdout, 'write').mockImplementation(write(out));
  vi.spyOn(process.stderr, 'write').mockImplementation(write(err));
  const prior = process.exitCode;
  process.exitCode = undefined;
  try {
    await main(words);
    return {
      code: Number(process.exitCode ?? 0),
      out: out.join(''),
      err: err.join(''),
    };
  } finally {
    process.exitCode = prior;
    vi.restoreAllMocks();
  }
}

afterEach(() => vi.restoreAllMocks());

/** The names a help lists under `heading`: the first word of each line beneath it. */
function listed(help: string, heading: string): string[] {
  const lines = help.split('\n');
  const start = lines.indexOf(`${heading}:`);
  if (start === -1) return [];
  const names: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.startsWith(' ')) {
      if (line.trim() === '') continue;
      break;
    }
    const name = /^ {2}(\S+)/.exec(line)?.[1];
    if (name !== undefined) names.push(name);
  }
  return names;
}

/** The verbs a capability declares, as its own refusal of a verb it lacks names them. */
async function declaredVerbs(capability: string): Promise<string[]> {
  const { err } = await run(capability, 'frob');
  const named = /the verbs are (.+?); run /.exec(err)?.[1];
  expect(named, `${capability} refusal names its verbs: ${err}`).toBeDefined();
  return (named as string).split(', ');
}

describe('the top-level help lists every command and capability', () => {
  it('names each command and each capability with its summary', async () => {
    const { code, out, err } = await run('--help');
    expect(code).toBe(0);
    expect(err).toBe('');
    const program = commandLine();
    expect(listed(out, 'Commands')).toEqual([...COMMANDS]);
    expect(listed(out, 'Capabilities')).toEqual([...CAPABILITIES]);
    for (const command of program.commands)
      expect(out, command.name()).toContain(command.description());
  });

  it('lists the commands, then the capabilities, and nothing else', async () => {
    const { out } = await run('--help');
    const at = (heading: string) => out.indexOf(`\n${heading}:\n`);
    expect(at('Commands')).toBeGreaterThan(-1);
    expect(at('Commands')).toBeLessThan(at('Capabilities'));
    const headings = out.split('\n').filter((line) => /^\S.*:$/.test(line));
    expect(headings).toEqual(['Options:', 'Commands:', 'Capabilities:']);
  });

  it('holds no blank spacer line and wraps no line', async () => {
    const { out } = await run('--help');
    expect(out.split('\n').slice(0, -1)).not.toContain('');
  });

  it('shows each capability’s usage as its verb alone', async () => {
    const { out } = await run('--help');
    for (const capability of CAPABILITIES)
      expect(out, capability).toMatch(
        new RegExp(`^ {2}${capability} <verb> {2,}\\S`, 'm'),
      );
    expect(out).not.toContain('[args...]');
  });

  it('opens with what the command is for, ahead of the usage line', async () => {
    const { out } = await run('--help');
    const [first, second] = out.split('\n');
    expect(first).toBe(PURPOSE);
    expect(second).toMatch(/^Usage: cratylus /);
    expect(out.split(PURPOSE)).toHaveLength(2);
  });
});

describe('the command describes itself', () => {
  it('prints the orientation and where everything else is, on stdout, for a call naming no command', async () => {
    const { code, out, err } = await run();
    expect(code).toBe(0);
    expect(err).toBe('');
    expect(out).toBe(
      `${ORIENTATION}\nRun \`cratylus --help\` for everything else.\n`,
    );
  });

  it('explains itself as data under --explain', async () => {
    const { code, out, err } = await run('--explain');
    expect(code).toBe(0);
    expect(err).toBe('');
    expect(JSON.parse(out)).toEqual({
      name: 'cratylus',
      purpose: PURPOSE,
      orientation: ORIENTATION,
    });
  });

  it.each([
    [['--explain', 'install']],
    [['--explain', '--version']],
    [['--version', '--explain']],
  ])(
    'refuses --explain with any other word, running nothing: %j',
    async (words) => {
      const { code, out, err } = await run(...words);
      expect(code).toBe(1);
      expect(out).toBe('');
      const lines = err.trimEnd().split('\n');
      expect(lines).toHaveLength(1);
      expect(lines[0]).toMatch(/^cratylus/);
      expect(lines[0]).toContain('--explain');
      expect(lines[0]).toContain('cratylus --help');
    },
  );

  it('states the purpose the domain model states, under the command’s name', () => {
    const model = readFileSync(
      join(packageRoot, '..', '..', 'design', 'model', 'purpose.md'),
      'utf8',
    );
    const paragraph = model.replace(/^# Purpose\n+/, '').trim();
    expect(PURPOSE).toBe(paragraph.replace(/^Cratylus/, CLI_BIN));
  });

  it('describes the package as what the command is for', () => {
    expect(manifest.description).toBe(PURPOSE);
  });
});

describe('the command answers its version', () => {
  it('answers --version and -v with the manifest version', async () => {
    for (const flag of ['--version', '-v']) {
      const { code, out, err } = await run(flag);
      expect(code).toBe(0);
      expect(err).toBe('');
      expect(out).toBe(`${manifest.version}\n`);
    }
  });

  it('says, for a build run from where it was built, the commit it was built from', () => {
    const dist = join(packageRoot, 'dist');
    const { commit, modified } = JSON.parse(
      readFileSync(join(dist, 'build.json'), 'utf8'),
    ) as { commit: string; modified: boolean };
    expect(commit).toMatch(/^[0-9a-f]{7,}$/);
    expect(
      execFileSync(process.execPath, [join(dist, 'cratylus.js'), '--version'], {
        encoding: 'utf8',
      }),
    ).toBe(`${manifest.version}+${commit}${modified ? '.modified' : ''}\n`);
  });
});

describe('each capability’s help names every verb it declares', () => {
  it.each(CAPABILITIES)('%s', async (capability) => {
    const verbs = await declaredVerbs(capability);
    const { code, out } = await run(capability, '--help');
    expect(code).toBe(0);
    expect(listed(out, 'Commands')).toEqual(verbs);
  });
});

describe('a usage error is one stderr line, exit 1, and nothing on stdout', () => {
  it.each([
    [['frobnicate'], ['frobnicate']],
    [
      ['install', '--harnes', 'omp'],
      ['--harnes', '--harness'],
    ],
    [['install', '--plugin', 'x'], ['--plugin']],
    [['install', '--bogus'], ['--bogus']],
    [['--versoin'], ['--versoin', '--version']],
    [
      ['install', '--scope', 'porject'],
      ['porject', 'user', 'project'],
    ],
    [
      ['install', '--agent-status', 'bogus'],
      ['bogus', 'show', 'hide'],
    ],
    [
      ['uninstall', '--harness', 'nope'],
      ['nope', 'omp'],
    ],
    [['uninstall'], ['--harness']],
    [['install', 'extra'], ['extra']],
    [['project'], ['project']],
    [['deploy'], ['deploy']],
  ] as const)('%j', async (words, names) => {
    const { code, out, err } = await run(...words);
    expect(code).toBe(1);
    expect(out).toBe('');
    const lines = err.trimEnd().split('\n');
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(/^cratylus/);
    expect(lines[0]).toContain('--help');
    for (const name of names) expect(lines[0], name).toContain(name);
    expect(err).not.toMatch(/^\s+at /m);
    expect(err).not.toContain('CACError');
  });

  it('names the command whose help to read', async () => {
    const { err } = await run('install', '--harnes', 'omp');
    expect(err).toContain('cratylus install --help');
  });
});

describe('neither README restates the orientation the command prints', () => {
  it('holds no line of it verbatim', () => {
    for (const [name, text] of [
      ['README.md', rootReadme],
      ['packages/cli/README.md', readme],
    ] as const)
      expect(
        ORIENTATION.split('\n').filter((line) => text.includes(line)),
        name,
      ).toEqual([]);
  });
});

describe('the README restates nothing a capability explains of itself', () => {
  it.each(CAPABILITIES)(
    'holds no purpose or when of %s or a verb',
    async (capability) => {
      const { code, out } = await run(capability, '--explain');
      expect(code).toBe(0);
      const explanation = JSON.parse(out) as {
        purpose: string;
        when: string;
        verbs: { purpose: string; when: string }[];
      };
      const said = [
        explanation.purpose,
        explanation.when,
        ...explanation.verbs.flatMap((v) => [v.purpose, v.when]),
      ];
      expect(said.filter((text) => readme.includes(text))).toEqual([]);
    },
  );
});

describe('the README reference names exactly what the help lists, each once', () => {
  /** Every page the program's help has, in the order it lists them: each command and
   *  capability, each capability followed by its verbs as `<capability> <verb>`, and
   *  for each the help it answers. */
  async function helpPages(): Promise<{ name: string; help: string }[]> {
    const pages: { name: string; help: string }[] = [];
    const top = (await run('--help')).out;
    const capabilities = listed(top, 'Capabilities');
    for (const heading of ['Commands', 'Capabilities'])
      for (const name of listed(top, heading)) {
        const help = (await run(name, '--help')).out;
        pages.push({ name, help });
        if (!capabilities.includes(name)) continue;
        for (const verb of listed(help, 'Commands'))
          pages.push({
            name: `${name} ${verb}`,
            help: (await run(name, verb, '--help')).out,
          });
      }
    return pages;
  }

  /** Every name the README's reference gives a heading: `### \`cratylus <name>\``. */
  const inReadme = [...readme.matchAll(/^#{2,4} `cratylus ([^`]+)`$/gm)].map(
    (match) => match[1] as string,
  );

  /** The flags a help lists under `Options:`, each as the help spells it (`-y`,
   *  `--yes`); `--help`, which every help lists and no entry repeats, is left out. */
  function flagsInHelp(help: string): string[] {
    const lines = help.split('\n');
    const flags: string[] = [];
    for (const line of lines.slice(lines.indexOf('Options:') + 1)) {
      if (!line.startsWith(' ')) break;
      const spec = /^ {2}(-.*?)(?: {2,}|$)/.exec(line)?.[1];
      if (spec !== undefined)
        flags.push(
          ...spec.split(', ').map((part) => part.split(' ')[0] as string),
        );
    }
    return flags.filter((flag) => flag !== '-h' && flag !== '--help');
  }

  /** The README's entries by name: the text under each `### \`cratylus <name>\``
   *  heading, up to the next heading. */
  function entries(markdown: string): Map<string, string> {
    const byName = new Map<string, string>();
    let name: string | undefined;
    for (const line of markdown.split('\n')) {
      const heading = /^#{1,6} (.*)$/.exec(line);
      if (heading !== null) {
        name = /^`cratylus ([^`]+)`$/.exec(heading[1] as string)?.[1];
        continue;
      }
      if (name !== undefined)
        byName.set(name, `${byName.get(name) ?? ''}${line}\n`);
    }
    return byName;
  }

  /** The flags an entry's `Flag` table names, each as the table spells it. */
  function flagsInEntry(entry: string): string[] {
    const flags: string[] = [];
    let inFlagTable = false;
    for (const line of entry.split('\n')) {
      if (line.startsWith('| Flag ')) inFlagTable = true;
      else if (!line.startsWith('|')) inFlagTable = false;
      const spec = inFlagTable ? /^\| `([^`]+)` /.exec(line)?.[1] : undefined;
      if (spec !== undefined)
        flags.push(
          ...spec.split(', ').map((part) => part.split(' ')[0] as string),
        );
    }
    return flags;
  }

  /** What an entry gets wrong of its help's flags: those the help lists and the entry
   *  does not name, and those the entry names and the help does not list. */
  interface FlagDiscrepancies {
    missing: string[];
    unlisted: string[];
  }

  function flagDiscrepancies(
    inHelp: string[],
    inEntry: string[],
  ): FlagDiscrepancies {
    return {
      missing: inHelp.filter((flag) => !inEntry.includes(flag)),
      unlisted: inEntry.filter((flag) => !inHelp.includes(flag)),
    };
  }

  /** What `documented` gets wrong of `listing`: the entries it lacks, names it holds
   *  twice, names the listing does not have, and, of the names both hold, those that
   *  stand in another place than the listing puts them. */
  function discrepancies(listing: readonly string[], documented: string[]) {
    const shared = [...new Set(documented)].filter((n) => listing.includes(n));
    const expected = listing.filter((n) => shared.includes(n));
    return {
      missing: listing.filter((name) => !documented.includes(name)),
      twice: [
        ...new Set(documented.filter((n, i) => documented.indexOf(n) !== i)),
      ],
      unlisted: documented.filter((name) => !listing.includes(name)),
      misplaced: shared.filter((name, i) => name !== expected[i]),
    };
  }

  it('lacks nothing the help lists, names nothing twice, and names nothing it does not', async () => {
    expect(
      discrepancies(
        (await helpPages()).map((page) => page.name),
        inReadme,
      ),
    ).toEqual({
      missing: [],
      twice: [],
      unlisted: [],
      misplaced: [],
    });
  });

  it('convicts a reference with an entry missing, one twice, and one it should not have', () => {
    expect(
      discrepancies(
        ['versionSkew', 'plan show', 'note'],
        ['plan show', 'plan show', 'frob', 'note'],
      ),
    ).toEqual({
      missing: ['versionSkew'],
      twice: ['plan show'],
      unlisted: ['frob'],
      misplaced: [],
    });
  });

  it('convicts a reference with a capability moved ahead of install', () => {
    const listing = [
      'install',
      'uninstall',
      'plan',
      'plan show',
      'versionSkew',
    ];
    expect(
      discrepancies(listing, [
        'versionSkew',
        'install',
        'uninstall',
        'plan',
        'plan show',
      ]),
    ).toEqual({
      missing: [],
      twice: [],
      unlisted: [],
      misplaced: ['versionSkew', 'install', 'uninstall', 'plan', 'plan show'],
    });
  });

  it('names in each entry the flags its help lists, and no others', async () => {
    const documented = entries(readme);
    const wrong: Record<string, FlagDiscrepancies> = {};
    for (const { name, help } of await helpPages()) {
      const found = flagDiscrepancies(
        flagsInHelp(help),
        flagsInEntry(documented.get(name) ?? ''),
      );
      if (found.missing.length > 0 || found.unlisted.length > 0)
        wrong[name] = found;
    }
    expect(wrong).toEqual({});
  });

  it('convicts an entry lacking a flag its help lists, and one naming a flag its help does not', () => {
    const help = [
      'Usage: cratylus install [options]',
      'Install the bundled canon, every one of its agents, and the rules you choose, into an agent harness on this machine, asking what you have not said',
      'Options:',
      '  --harness <name>            The harness to install into',
      '  --model-roles <roles>       The model each role routes to',
      '  -y, --yes                   Take the default of every decision',
      '  -h, --help                  display help for command',
      '',
    ].join('\n');
    const reference = [
      '### `cratylus install`',
      '',
      '| Flag               | What it does                   |',
      '| ------------------ | ------------------------------ |',
      '| `--harness <name>` | The harness to install into    |',
      '| `--frob`           | A flag the help does not list  |',
      '',
      '### `cratylus uninstall`',
      '',
      '| Flag      | What it does |',
      '| --------- | ------------ |',
      '| `--other` | Not this one |',
      '',
    ].join('\n');
    expect(
      flagDiscrepancies(
        flagsInHelp(help),
        flagsInEntry(entries(reference).get('install') ?? ''),
      ),
    ).toEqual({
      missing: ['--model-roles', '-y', '--yes'],
      unlisted: ['--frob'],
    });
  });
});
