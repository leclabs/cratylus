// ─────────────────────────────────────────────────────────────────────────────
// THE COMMAND'S SELF-DESCRIPTION — the one place its words live.
//
// What the command is for, how using it starts, and its principle, with where its
// domain model lives. The command's help opens with the purpose, its bare call prints
// the orientation, `--explain` gives the explanation as data, install ends with the
// start line, and the omp extension shows the orientation it reads from `--explain` in
// every session. None of them restates a word of it.
// ─────────────────────────────────────────────────────────────────────────────

import { CLI_BIN } from './bin-name.js';
import { PURPOSE_PARAGRAPH } from './purpose.generated.js';

/** What the command is for: the domain model's purpose, `design/model/purpose.md`'s paragraph, composed when the runtime is built, with the command's name for the product's. */
export const PURPOSE = PURPOSE_PARAGRAPH.replace(/^Cratylus/, CLI_BIN);

/** How using it starts. */
export const START = `To start, the product owner launches the business analyst with \`omp --agent business-analyst\` and says what he wants: it holds the domain model and hands the work to the other agents ${CLI_BIN} installed, so he writes none of his own.`;

/** Its principle, with where its domain model lives. */
export const PRINCIPLE =
  'Its principle: cratylism, whose domain model is at https://github.com/leclabs/cratylus/tree/main/design/model/context-engineering.';

/** What a newcomer needs first: the purpose, the start and the principle, a line each. */
export const ORIENTATION = [PURPOSE, START, PRINCIPLE].join('\n');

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
