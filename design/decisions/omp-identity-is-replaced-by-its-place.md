# omp's identity is replaced by its place

A cratylus agent's session, launched with `omp --agent` or dispatched, carries omp's system prompt as omp built it, its identity replaced. The cratylus omp extension does it in `before_agent_start`, on every turn, from the blocks omp built that turn. A cratylus agent is a declaration whose file lies in the installation's `agents/` directory, by real path; every other session keeps omp's prompt whole.

Standing choices:

- omp's identity is block 0's first paragraph, from its start up to its first blank line (a CRLF one included), and is replaced only where block 0 opens with the words `You are`. It is found by its place, never by its wording: omp rewords its prose release after release, while the layout of its blocks has held and the identity paragraph has opened block 0 since omp 18.20.2.
- Every other part of omp's prompt is kept as omp built it, byte for byte: block 0 from that blank line on, every other block, a dispatched agent's per-spawn block among them, and whatever a newer omp adds. Nothing is classified, reworded or named; cratylus ships no copy of omp's prompt or template.
- A launched agent's identity becomes its definition (`You are the agent <name>: <description>`, then its body), followed by `This definition governs where the guidance that follows conflicts with it.` A dispatched agent's, whose definition omp places in its per-spawn `⁂ Role`, becomes `Your role governs where this prompt's other guidance conflicts with it.` omp's constraints on the agent stay; the precedence statement settles a conflict in the definition's favour.
- Where block 0 opens with no identity, the replacement is put before it as a block of its own, omp's prompt kept whole, and the session start says once that omp's identity was not found: through the session's UI, or on standard error for a main session omp gives no UI (print mode). A dispatched agent shares its process with the session that dispatched it, which owns standard error, so it says it through its UI alone.
- The prompt is a function of omp's blocks alone: an unchanged base gives the identical prompt turn after turn, so omp's prompt cache holds.
- No template route: `SYSTEM_TEMPLATE.md`, `--system-prompt-template` and `systemPromptTemplates` reach every session, or every session on a model, none of them scoped to an agent; and a template copies omp's prose, which drifts from omp's own with each release.
- No CLI flag route: omp reads `--system-prompt` and `--append-system-prompt` from its command line before it loads extensions, so the extension that resolves `--agent` cannot supply them.
- Settings are held per launch, never written: an `--agent` launch holds `personality: none`, as omp gives every dispatched child, beside the settings its declaration states, and puts each back when the launch ends.

Measured on omp 19.4.3, the wake turns of a warm-revived dispatched agent run on omp's prompt as omp built it: omp discards the prompt its revival replay of `before_agent_start` returns, and turns an agent starts itself skip the hook, so no extension reaches them.
