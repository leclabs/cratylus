// ─────────────────────────────────────────────────────────────────────────────
// THE COMMAND'S SELF-DESCRIPTION — the one place its words live.
//
// What the command is for, how using it starts, and where its theory is. The
// command's help opens with the purpose, its bare call prints the orientation,
// `--explain` gives the explanation as data, install ends with the start line, and
// the omp extension shows the orientation it reads from `--explain` in every
// session. None of them restates a word of it.
// ─────────────────────────────────────────────────────────────────────────────

import { CLI_BIN } from './bin-name.js';

/** What the command is for: the domain model's purpose, `design/model/purpose.md`'s paragraph with the command's name for the product's. */
export const PURPOSE = `${CLI_BIN} installs a team of AI agents in industry roles, with its rules and capabilities, into the agent harness its product owner already uses. The team holds the product owner's meaning in a living domain model, and realizes it by behaviour-driven development. Every text an agent reads, from ${CLI_BIN} or from the team, is context one agent writes for another, by Cratylic context design.`;

/** How using it starts. */
export const START = `To start, the product owner launches the business analyst with \`omp --agent business-analyst\` and says what he wants: it holds the domain model and hands the work to the other agents ${CLI_BIN} installed, so he writes none of his own.`;

/** Where its theory is, for when someone asks why it works. */
export const THEORY =
  'Why it works, when asked: Cratylic context design, whose domain model is at https://github.com/leclabs/cratylus/tree/main/design/model/context-engineering.';

/** What a newcomer needs first: the purpose, the start and the theory, a line each. */
export const ORIENTATION = [PURPOSE, START, THEORY].join('\n');

/** The command, as it explains itself. */
export interface CommandExplanation {
  readonly name: string;
  readonly purpose: string;
  readonly orientation: string;
}

/** The command's explanation, as `--explain` gives it. */
export const EXPLANATION: CommandExplanation = {
  name: CLI_BIN,
  purpose: PURPOSE,
  orientation: ORIENTATION,
};
