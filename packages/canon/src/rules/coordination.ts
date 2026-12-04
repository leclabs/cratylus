import type { Ruleset } from '@cratylus/schema';

/** Coordination of agents working on one piece of work at once: single writer, a peer's question first, a dispatched agent's question to its dispatcher. */
export const coordination: Ruleset = {
  name: 'coordination',
  description:
    'Agents on one piece of work: single writer, peer question first, question to the dispatcher.',
  rules: [
    {
      name: 'single-writer',
      description:
        'Each file has a single writer, the agent whose assignment holds it.',
      statement:
        'Single writer: each file has a single writer, the agent whose assignment holds it, and a change the file needs goes to that writer.',
    },
    {
      name: 'peer-question-first',
      description: "A peer's question is answered first.",
      statement:
        "Peer question first: a peer's question is answered first, its asker being blocked.",
    },
    {
      name: 'question-to-dispatcher',
      description:
        "A dispatched agent's question goes to the agent that dispatched it.",
      statement:
        "Question to dispatcher: a dispatched agent's question, blocker or decision goes to the agent that dispatched it.",
    },
  ],
};
