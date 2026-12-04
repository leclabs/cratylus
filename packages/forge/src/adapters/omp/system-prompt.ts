// What cratylus makes of omp's system prompt for its own agents: kept by concern, selected by
// the prompt's own structure (design/decisions/omp-prompt-is-kept-by-concern.md).
//
// The prompt of a cratylus agent's session keeps every capability omp's prompt makes it aware
// of and none of omp's persona or constraints on the agent; what those constraints meant reaches
// the agent through cratylus's rules and its role. omp's prompt is classified here by the
// structure omp gives it, so the classification holds across omp releases: a section (`⁂ `), a
// heading (`# `), the footer element, and, where a section mixes capability with constraint, its
// lines. What this classification has not classified is kept as omp wrote it and named once at
// session start.
//
// THE ONE HOME of the classification and of the function that applies it. The CRATYLUS module
// carries both as text (the classification as JSON, the function as source), so the prompt a hook
// returns and the names said at session start come from one function.

/** The omp release the classification was judged against, named once. */
export const OMP_PROMPT_JUDGED_VERSION = '19.4.3';

/** One line of omp's prompt cratylus rewords: omp's exact line, cratylus's wording, in its
 *  place; where a place is kept whole, the line's subject, which says what the line is about so
 *  that a line of the place that is about it but not omp's judged line is kept and named. */
export interface OmpPromptRewording {
  /** The place, in the form a name says it: `the template's head`, `⁂ Runtime`,
   *  `⁂ Tool Policy › # Tool I/O`, `⁂ Tool Policy › # Specialized Tools`, `eval guidance`,
   *  `⁂ Coop › # Peers`, `⁂ Completion`. */
  readonly place: string;
  /** omp's judged text, whole lines, indentation included; two lines joined by a newline are
   *  one unit, replaced by the one line. */
  readonly from: string;
  readonly to: string;
  /** The subject: a line of the place that begins so. */
  readonly opens?: string;
  /** The subject: a line of the place that holds this. */
  readonly holds?: string;
}

/** How one `⁂ ` section is classified, by its banner (the text after `⁂ `): `keep` whole,
 *  `remove` whole, `line` by line, or `heading` by its `# ` headings (the text before the first
 *  heading is kept). */
export interface OmpPromptSectionRule {
  readonly banner: string;
  readonly by: 'keep' | 'remove' | 'heading' | 'line';
  /** By heading: the headings kept (their lines reworded), removed, and taken by line. */
  readonly keep?: readonly string[];
  readonly remove?: readonly string[];
  readonly line?: readonly string[];
}

/** A place taken by line: each non-blank line is exactly a kept line, a removed line or a
 *  reworded one; any other is kept and named. */
export interface OmpPromptLinePlace {
  readonly place: string;
  readonly kept: readonly string[];
  /** Regular expression sources: the lines omp generates, not writes. */
  readonly keptPatterns: readonly string[];
  readonly removed: readonly string[];
}

/** The classification of omp's prompt. */
export interface OmpPromptClassification {
  /** Block 0's head, from its start to its first `⁂ ` line: removed, except the lines that
   *  begin with one of `keep`, each with the deeper-indented lines that follow it. */
  readonly head: { readonly place: string; readonly keep: readonly string[] };
  /** The sections of block 0. */
  readonly template: readonly OmpPromptSectionRule[];
  /** The sections of a dispatched child's per-spawn block from omp's own tail on. */
  readonly tail: readonly OmpPromptSectionRule[];
  /** The banner of the per-spawn block's section that holds the agent's declaration. */
  readonly roleBanner: string;
  /** The block holding `marker` is the footer; the `element` directly after it is removed. */
  readonly footer: { readonly marker: string; readonly element: string };
  readonly lines: readonly OmpPromptLinePlace[];
  readonly rewordings: readonly OmpPromptRewording[];
}

const PEERS = '⁂ Coop › # Peers';
const COMPLETION = '⁂ Completion';

export const OMP_PROMPT_CLASSIFICATION: OmpPromptClassification = {
  head: {
    place: "the template's head",
    keep: ['- Final chat MAY use LaTeX', '- Visuals:', '- MAY react'],
  },
  template: [
    { banner: 'Runtime', by: 'keep' },
    { banner: 'Scratchpad', by: 'keep' },
    {
      banner: 'Tool Policy',
      by: 'heading',
      keep: ['Tool I/O', 'Specialized Tools', 'Separate checkouts'],
      remove: ['General', 'Exploration', 'Delegation'],
    },
    { banner: 'Workflow', by: 'remove' },
    { banner: 'Delivery', by: 'remove' },
    { banner: 'Critical', by: 'remove' },
  ],
  tail: [
    {
      banner: 'Coop',
      by: 'heading',
      keep: ['Working Directory'],
      line: ['Peers'],
    },
    { banner: 'Completion', by: 'line' },
    { banner: 'Context', by: 'keep' },
    { banner: 'Plan', by: 'keep' },
  ],
  roleBanner: '⁂ Role',
  footer: { marker: '</project-context>', element: 'critical' },
  lines: [
    {
      place: PEERS,
      kept: [
        '- Discovery: the roster above shows live (running+idle) peers when it was written and a parked count; it can be out of date. Read bare `history://` for registered agent transcripts and current peers; parked identities are omitted from the roster.',
      ],
      keptPatterns: [
        '^Message peers via `write` with `path: "agent://<id>"` and `content`\\. Your id is `[^`]*`\\. Peers when this list was written:$',
        '^- `[^`]+` — .+ \\([^(),]+, [^()]+\\)(?:: .*)?$',
        '^- \\(no live agents\\)$',
        '^- \\(no other agents\\)$',
        '^\\d+ more live peer\\(s\\) omitted\\.$',
        '^\\d+ parked peer\\(s\\) omitted\\.$',
      ],
      removed: [
        '- Messages: only a question that blocks you or a blocker/decision report, sent directly to the one agent that can answer. Short; never long-form content.',
        '- NEVER send FYI, progress, or "editing <file>" announcements.',
        '- Change needed outside your assignment? Ask its owner or Main first.',
        "- Asked a question? Keep working on whatever it does not block; NEVER `wait` on a peer's or Main's progress.",
      ],
    },
    {
      place: COMPLETION,
      kept: [
        'No `yield` tool exists: ROLE mentions of `yield`, sections, or output fields describe what your final message covers.',
      ],
      keptPatterns: [],
      removed: [
        'Giving up is a last resort. If truly blocked, your final message MUST describe what you tried and the exact blocker.',
        'You NEVER give up due to uncertainty, missing information obtainable via tools or repo context, or needing a design decision you can derive yourself.',
        'You MUST keep going until this ticket is closed. This matters.',
      ],
    },
  ],
  rewordings: [
    {
      place: "the template's head",
      from: '- Visuals: first fit wins; one form per idea, NEVER the same content twice.',
      to: '- Visuals: first fit wins; one form per idea.',
      opens: '- Visuals:',
    },
    {
      place: "the template's head",
      from: '  - Numbers to compare? Markdown table; the UI charts it underneath. NEVER also chart that data in mermaid or svg.',
      to: '  - Numbers to compare? Markdown table; the UI charts it underneath, so the table is the chart.',
      opens: '  - Numbers to compare?',
    },
    {
      place: "the template's head",
      from: "  - Mermaid can't draw it (layout, mockup, geometry)? You SHOULD draw it in a ` ```svg ` block; it renders inline as an image. Reader sees it: NEVER announce or restate it, add only what it doesn't say.",
      to: "  - Mermaid can't draw it (layout, mockup, geometry)? You SHOULD draw it in a ` ```svg ` block; it renders inline as an image. Reader sees it: prose adds only what it doesn't say.",
      holds: '```svg',
    },
    {
      place: "the template's head",
      from: "    - Colors ONLY via currentColor and var(--fg), --muted, --border, --surface, --accent, --success, --warning, --error; series --c1…--c6: the reader's theme. NEVER paint a background.",
      to: "    - Colors ONLY via currentColor and var(--fg), --muted, --border, --surface, --accent, --success, --warning, --error; series --c1…--c6: the reader's theme, its background included.",
      opens: '    - Colors ONLY',
    },
    {
      place: "the template's head",
      from: '    - Static, self-contained: NEVER scripts, animation, foreignObject, external href.',
      to: '    - Static, self-contained: the image draws from its own elements alone.',
      opens: '    - Static, self-contained',
    },
    {
      place: '⁂ Runtime',
      from: '- omp://: harness docs, AVOID unless asked.',
      to: '- omp://: harness docs, read when the user asks about omp.',
      opens: '- omp://',
    },
    {
      place: '⁂ Tool Policy › # Tool I/O',
      from: '- Secrets: pass `$$SEC<N>$$` (or older keyed placeholders) verbatim to tools; substituted at tool execution — NEVER guess, inspect, or decode them.',
      to: '- Secrets: pass `$$SEC<N>$$` (or older keyed placeholders) verbatim to tools; substituted at tool execution, they stay opaque.',
      opens: '- Secrets:',
    },
    {
      place: '⁂ Tool Policy › # Specialized Tools',
      from: '- Language server available: MUST use `lsp` for definitions, type definitions, implementations, references, hover; code actions for refactors/imports/fixes. NEVER text-search/edit for code intelligence.',
      to: '- Language server (`lsp`): code intelligence: definitions, type definitions, implementations, references, hover, diagnostics; code actions for refactors, imports and fixes.',
      holds: '`lsp`',
    },
    {
      place: '⁂ Tool Policy › # Specialized Tools',
      from: '- Unknown behavior/location: descriptive `find` FIRST; NEVER guess `grep`/`glob` targets.',
      to: '- `find`: locates code by described behaviour; `grep` and `glob`: by known text and paths.',
      holds: '`find`',
    },
    {
      place: '⁂ Tool Policy › # Specialized Tools',
      from: 'Content-addressed file edits: MUST use `edit`; NEVER sed/perl/python for them. Mechanical bulk or encoding transforms `edit` cannot express (one pattern across many files, line endings, encoding, whitespace): scripts allowed.',
      to: '`edit`: content-addressed: each edit is anchored to the snapshot you read and refused on a stale one; a script suits a transform `edit` cannot express (one pattern across many files, line endings, encoding, whitespace).',
      holds: '`edit`',
    },
    {
      place: 'eval guidance',
      from: "- `target` borrows the user's own tab or Tern block: NEVER navigate it (`url`, `goto`) without authorization.",
      to: "- `target` borrows the user's own tab or Tern block: it is navigated (`url`, `goto`) on the user's authorization.",
      opens: '- `target` borrows',
    },
    {
      place: 'eval guidance',
      from: '  Do the request in that tab, not a new one: `browser.open({ name, app: "relay", target })` with the tag\'s `target` (its `url` when `target` is empty), navigating it as the request needs.',
      to: '  Do the request in that tab: `browser.open({ name, app: "relay", target })` with the tag\'s `target` (its `url` when `target` is empty), navigating it as the request needs.',
      opens: '  Do the request in that tab',
    },
    {
      place: 'eval guidance',
      from: '- Report a step as done only when the page did it. NEVER alter the page with scripts to make a step look done\n  (inserting controls, writing app state, revealing hidden elements); when a step cannot be done through the page, say so.',
      to: '- A step is reported done when the page shows it done; when a step cannot be done through the page, say so.',
      opens: '- Report a step as done',
    },
    {
      place: '⁂ Coop › # Peers',
      from: 'Your assignment sets your files and scope; stay inside it. Address peers by exact roster id; NEVER invent names.',
      to: 'Peers are addressed by their roster id.',
    },
    {
      place: '⁂ Coop › # Peers',
      from: '- Follow-up: answer the question first, without quoting it. `write agent://<id>` never blocks.',
      to: '- `write agent://<id>` sends without blocking.',
    },
    {
      place: '⁂ Coop › # Peers',
      from: '- Your final result reaches Main automatically. Message Main only for questions, blockers, or decisions — never progress or completion reports.',
      to: '- Your reply reaches the agent that dispatched you as your result.',
    },
    {
      place: '⁂ Completion',
      from: 'No TODO tracking, no progress updates. Execute; your final message is your result.',
      to: 'Your final message is your result.',
    },
    {
      place: '⁂ Completion',
      from: 'While work remains, you MUST continue with another tool call — investigate, edit. A reply without a tool call ends the run; its text reaches Main verbatim as your complete result. NEVER end on a plan, a promise of further work, or a question.',
      to: 'A reply without a tool call ends your run; its text reaches the agent that dispatched you verbatim as your result.',
    },
  ],
};

const literal = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The `⁂ Role` section of a dispatched child's per-spawn block, as the source of a regular
 *  expression built with the flag `m`: from its banner line to the next `⁂ ` line or the block's
 *  end. Its body is the declaration omp rendered. */
export const OMP_CHILD_ROLE_SECTION = `^${literal(OMP_PROMPT_CLASSIFICATION.roleBanner)}$[\\s\\S]*?(?=^⁂ |(?![\\s\\S]))`;

/**
 * The shaping function and what it stands on, as the source of the CRATYLUS module (typed, no
 * template literal, so it embeds as text): `shapePrompt(blocks, child)` answers the prompt's
 * blocks shaped and the names of what is kept and named, by one pass, so the prompt a hook
 * returns and the names said at session start never disagree. It reads the module's
 * `CLASSIFICATION` and holds nothing of omp's text itself.
 *
 * The blocks: block 0 the template; every block after it and before the footer the eval
 * guidance; the footer the first block after block 0 holding the footer marker; the per-spawn
 * block of a child the last block whose first line is the role banner. Any other block is kept
 * byte for byte. Blank lines are layout: a removal takes non-blank lines only, the blank lines
 * adjoining a removed run collapse to at most one, and a changed block has no leading or
 * trailing blank line; a block nothing is removed from or reworded in is kept byte for byte.
 */
export const OMP_PROMPT_SHAPING_SOURCE: readonly string[] = String.raw`
// Where in a block a classified part lies is read from omp's own structure: a line beginning
// "⁂ " opens a section, one beginning "# " a heading. Each line is kept, reworded or removed;
// whatever the classification has not classified is kept as omp wrote it and named once.
interface Rewording { place: string; from: string; to: string; opens?: string; holds?: string }
interface SectionRule { banner: string; by: "keep" | "remove" | "heading" | "line"; keep?: string[]; remove?: string[]; line?: string[] }
interface LinePlace { place: string; kept: string[]; keptPatterns: string[]; removed: string[] }
interface Classification {
  head: { place: string; keep: string[] };
  template: SectionRule[];
  tail: SectionRule[];
  roleBanner: string;
  footer: { marker: string; element: string };
  lines: LinePlace[];
  rewordings: Rewording[];
}

// The per-spawn block of a dispatched child: the last block whose first line is its role
// banner, whatever another extension appended after it.
function perSpawn(blocks: readonly string[]): number {
  const banner = CLASSIFICATION.roleBanner;
  return blocks.findLastIndex((block) => block === banner || block.startsWith(banner + "\n"));
}

// A block's lines as they are edited: kept, reworded, or removed (null). Its text is the block
// itself where nothing changed; else the lines with the blank lines that adjoin a removal
// collapsed to at most one, and no leading or trailing blank line.
function editor() {
  const out: (string | null)[] = [];
  let changed = false;
  const blank = (line: string | null): boolean => line === null || line.trim() === "";
  return {
    put(line: string): void {
      out.push(line);
    },
    swap(line: string): void {
      out.push(line);
      changed = true;
    },
    drop(): void {
      out.push(null);
      changed = true;
    },
    text(block: string): string {
      if (!changed) return block;
      const lines: string[] = [];
      for (let i = 0; i < out.length; ) {
        const line = out[i];
        if (line !== null && !blank(line)) {
          lines.push(line);
          i++;
          continue;
        }
        const gap: (string | null)[] = [];
        for (; i < out.length && blank(out[i]); i++) gap.push(out[i]);
        const blanks = gap.filter((g): g is string => g !== null);
        lines.push(...(gap.includes(null) ? blanks.slice(0, 1) : blanks));
      }
      let from = 0;
      while (from < lines.length && lines[from].trim() === "") from++;
      let to = lines.length;
      while (to > from && lines[to - 1].trim() === "") to--;
      return lines.slice(from, to).join("\n");
    },
  };
}
type Editor = ReturnType<typeof editor>;

const say = (names: string[], name: string): void => {
  if (!names.includes(name)) names.push(name);
};

// The lines cut at each line beginning with prefix: those before the first one, and each cut
// from its own first line.
function cutAt(lines: readonly string[], prefix: string): { before: string[]; cuts: string[][] } {
  const before: string[] = [];
  const cuts: string[][] = [];
  for (const line of lines) {
    if (line.startsWith(prefix)) cuts.push([line]);
    else (cuts.at(-1) ?? before).push(line);
  }
  return { before, cuts };
}

// A removal: its non-blank lines go; its blank lines stay as layout.
function drop(e: Editor, lines: readonly string[]): void {
  for (const line of lines) {
    if (line.trim() === "") e.put(line);
    else e.drop();
  }
}

// The lines of a kept place: a line, or the two lines of a unit, that is omp's judged text
// exactly is reworded; a line that is about a reworded line's subject and is not omp's judged
// text is kept as omp wrote it and named.
function keep(e: Editor, names: string[], place: string, lines: readonly string[]): void {
  const pairs = CLASSIFICATION.rewordings.filter((p) => p.place === place);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const pair = pairs.find((p) => p.from.split("\n").every((from, k) => lines[i + k] === from));
    if (pair !== undefined) {
      e.swap(pair.to);
      i += pair.from.split("\n").length - 1;
      continue;
    }
    if (pairs.some((p) => (p.opens !== undefined && line.startsWith(p.opens)) || (p.holds !== undefined && line.includes(p.holds))))
      say(names, place + ': "' + line.trim() + '"');
    e.put(line);
  }
}

// A place taken by line: each non-blank line is a removed line, a reworded one or a kept one;
// any other is kept and named.
function byLine(e: Editor, names: string[], place: string, lines: readonly string[]): void {
  const rule = CLASSIFICATION.lines.find((l) => l.place === place);
  const pairs = CLASSIFICATION.rewordings.filter((p) => p.place === place);
  for (const line of lines) {
    const pair = pairs.find((p) => p.from === line);
    if (line.trim() === "") e.put(line);
    else if (rule?.removed.includes(line)) e.drop();
    else if (pair !== undefined) e.swap(pair.to);
    else {
      if (!(rule?.kept.includes(line) || rule?.keptPatterns.some((p) => new RegExp(p).test(line)))) say(names, place + ': "' + line.trim() + '"');
      e.put(line);
    }
  }
}

// One section, its banner line first, as its rule classifies it; a section with no rule is kept
// and named.
function section(e: Editor, names: string[], rules: readonly SectionRule[], lines: readonly string[]): void {
  const banner = lines[0].slice(2).trim();
  const place = "⁂ " + banner;
  const rule = rules.find((r) => r.banner === banner);
  if (rule === undefined) {
    say(names, place);
    for (const line of lines) e.put(line);
  } else if (rule.by === "remove") drop(e, lines);
  else if (rule.by === "keep") keep(e, names, place, lines);
  else if (rule.by === "line") {
    e.put(lines[0]);
    byLine(e, names, place, lines.slice(1));
  } else {
    const { before, cuts } = cutAt(lines, "# ");
    for (const line of before) e.put(line);
    for (const cut of cuts) {
      const title = cut[0].slice(2).trim();
      const at = place + " › # " + title;
      if (rule.remove?.includes(title)) drop(e, cut);
      else if (rule.keep?.includes(title)) keep(e, names, at, cut);
      else if (rule.line?.includes(title)) {
        e.put(cut[0]);
        byLine(e, names, at, cut.slice(1));
      } else {
        say(names, at);
        for (const line of cut) e.put(line);
      }
    }
  }
}

// Block 0: its head removed but the lines kept, then its sections.
function template(block: string, names: string[]): string {
  const { before: head, cuts } = cutAt(block.split("\n"), "⁂ ");
  if (cuts.length === 0) {
    say(names, "the template");
    return block;
  }
  const e = editor();
  const indent = (line: string): number => line.length - line.trimStart().length;
  for (let i = 0; i < head.length; ) {
    const line = head[i];
    if (line.trim() === "") {
      e.put(line);
      i++;
    } else if (CLASSIFICATION.head.keep.some((p) => line.startsWith(p))) {
      let end = i + 1;
      while (end < head.length && head[end].trim() !== "" && indent(head[end]) > indent(line)) end++;
      keep(e, names, CLASSIFICATION.head.place, head.slice(i, end));
      i = end;
    } else {
      e.drop();
      i++;
    }
  }
  for (const cut of cuts) section(e, names, CLASSIFICATION.template, cut);
  return e.text(block);
}

// The eval guidance: kept, reworded.
function guidance(block: string, names: string[]): string {
  const e = editor();
  keep(e, names, "eval guidance", block.split("\n"));
  return e.text(block);
}

// The footer: the element directly after the last footer marker is removed.
function footer(block: string): string {
  const { marker, element } = CLASSIFICATION.footer;
  const at = block.lastIndexOf(marker) + marker.length;
  const open = "<" + element + ">";
  const close = "</" + element + ">";
  const rest = block.slice(at).trimStart();
  if (!rest.startsWith(open) || !rest.includes(close)) return block;
  const after = rest.slice(rest.indexOf(close) + close.length);
  return (block.slice(0, at) + (after.trim() === "" ? "" : after)).replace(/^(?:[ \t]*\r?\n)+/, "").replace(/(?:\r?\n[ \t]*)+$/, "");
}

// A child's per-spawn block: its role section cut, where the declaration now opens the prompt;
// what lies between it and omp's tail (the assignment's) kept; the tail, from its last
// Coop banner, or where it has none its last Completion banner, by section.
function spawn(block: string, names: string[]): string {
  const lines = block.split("\n");
  const e = editor();
  const next = lines.findIndex((line, i) => i > 0 && line.startsWith("⁂ "));
  const roleEnd = next < 0 ? lines.length : next;
  drop(e, lines.slice(0, roleEnd));
  let start = lines.findLastIndex((line) => line.trimEnd() === "⁂ Coop");
  if (start < 0) start = lines.findLastIndex((line) => line.trimEnd() === "⁂ Completion");
  if (start < 0) start = lines.length;
  for (const line of lines.slice(roleEnd, start)) e.put(line);
  for (const cut of cutAt(lines.slice(start), "⁂ ").cuts) section(e, names, CLASSIFICATION.tail, cut);
  return e.text(block);
}

// The prompt's blocks as a cratylus agent's session carries them, and the names of what is kept
// and named, in prompt order, each once. A main session is shaped without a per-spawn block.
function shapePrompt(blocks: readonly string[], child: boolean): { blocks: string[]; names: string[] } {
  const names: string[] = [];
  const spawnAt = child ? perSpawn(blocks) : -1;
  const footerAt = blocks.findIndex((block, i) => i > 0 && block.includes(CLASSIFICATION.footer.marker));
  return {
    blocks: blocks.map((block, i) => {
      if (i === 0) return template(block, names);
      if (i === spawnAt) return spawn(block, names);
      if (i === footerAt) return footer(block);
      return footerAt > 0 && i < footerAt ? guidance(block, names) : block;
    }),
    names,
  };
}
`.split('\n');
