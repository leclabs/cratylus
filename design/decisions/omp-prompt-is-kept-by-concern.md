# omp's system prompt is kept by concern, selected by its structure

A cratylus agent's session, launched with `omp --agent` or dispatched, opens its system prompt with the agent's definition and keeps, of omp's prompt, what makes the agent aware of omp's capabilities; omp's persona and its constraints on the agent are removed. The cratylus omp extension does it in `before_agent_start`, on every turn, from the blocks omp built that turn. A cratylus agent is a declaration whose file lies in the installation's `agents/` directory, by real path; every other session keeps omp's prompt whole.

Standing choices:

- Removal selects by omp's structure: the `⁂` sections of the template, the `#` headings of a section classified by heading (`⁂ Tool Policy`, `⁂ Coop`), the template's head before its first `⁂` (its rendering lines kept), and the `<critical>` element directly after `</project-context>`. A section's wording can change from release to release while its banner holds, so a reworded constraint goes with its section. Only `⁂ Coop › # Peers` and `⁂ Completion`, which mix capability and constraint, are classified line by line, each constraint line by its exact text.
- A capability line worded as a constraint is replaced by cratylus's affirmative wording, line for line, only where omp's line is exactly the one judged. Where omp's line differs, omp's line is kept. This is the one place cratylus adds text to omp's prompt.
- What cratylus has not classified is kept: a `⁂` section, a heading of a section classified by heading, a line of a section classified by line, and a line of a kept section on the subject of a judged pair that is not the judged line. Each is named once at session start, in one message, through the session's UI, or on standard error for a main session omp gives no UI (print mode). A dispatched agent shares its process with the session that dispatched it, which owns standard error, so it names through its UI alone.
- The classification and the rewording pairs have one home in the extension's source and are judged against one omp release, named once: omp 19.4.3.
- Text the prompt carries that is not omp's own stays byte for byte: the project context and the append in the footer, the assignment's `⁂ Context` and `⁂ Plan`, another extension's block. A block cratylus changes nothing in is kept byte for byte.
- No template route: `SYSTEM_TEMPLATE.md`, `--system-prompt-template` and `systemPromptTemplates` replace only the template block and reach every session, or every session on a model; omp's template data and agent definitions carry no agent name to scope one to cratylus's agents.
- Settings are held per launch, never written: an `--agent` launch holds `personality: none`, as omp gives every dispatched child, and puts it back when the launch ends. Every setting that gates capability text stays the product owner's.
- Cratylus ships no copy of omp's prompt or template.

With omp 19.4.3, the wake turns of a warm-revived dispatched agent run on omp's prompt as omp built it: omp discards the prompt its revival replay of `before_agent_start` returns, and turns an agent starts itself skip the hook, so no extension reaches them.
