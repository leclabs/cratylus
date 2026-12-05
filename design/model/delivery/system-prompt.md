# system prompt

The one the harness builds each turn. A cratylus agent's, launched with --agent or dispatched, opens with the agent's definition and keeps, of the harness's own text, what makes the agent aware of the harness's capabilities: the harness's persona and its constraints on the agent are removed by section, a part cratylus has not classified (a block, a section, a heading or an element) is kept and named at session start, and a capability line cratylus judged is replaced by its affirmative wording while the harness's line is the one judged. Cratylus judges one harness release, every line its prompt can render under any setting included; only what that release cannot render is named. Any other session's is the harness's whole. Dumped to a file the product owner names

## Examples

### a launched agent's system prompt

Given cratylus installed
When an agent launches with --agent
Then its system prompt opens with the agent's definition
And it holds the harness's capabilities, its tools, internal URLs and project context among them
And it holds neither the harness's persona nor its constraints on the agent

### a dispatched agent's system prompt

Given cratylus installed
When an agent dispatches another
Then the dispatched agent's system prompt opens with its definition, and holds its assignment's context
And it holds the harness's capabilities, how its result reaches the agent that dispatched it among them
And it holds neither the harness's persona nor its constraints on the agent

### another session keeps the harness's prompt whole

Given cratylus installed
When a session starts without --agent
Then its system prompt is the harness's whole, its personality included

### removes a constraint the harness rewords

Given a harness release that rewords a line of a section cratylus removes
When an agent launches with --agent
Then its system prompt holds nothing of that section

### keeps what a newer harness adds

Given a harness release whose prompt has a section cratylus has not classified
When an agent launches with --agent
Then its system prompt keeps that section
And the session start names it

### names an unclassified section without a UI

Given a harness release whose prompt has a section cratylus has not classified
When an agent launches with --agent in print mode
Then standard error names that section

### names nothing a setting renders differently

Given a harness setting under which the judged release renders a judged line differently
When an agent launches with --agent
Then the session start names nothing

### rewords a judged capability line

Given a harness whose line on its find tool is the one cratylus judged
When an agent launches with --agent
Then its system prompt holds cratylus's affirmative wording of that line in its place

### keeps a capability line the harness rewords

Given a harness release whose line on its find tool differs from the one cratylus judged
When an agent launches with --agent
Then its system prompt holds the harness's line
And the session start names it

### dumps the system prompt to a file

Given cratylus installed
When a session run with --dump-system-prompt <file> starts a turn
Then the file holds the system prompt that turn carries, its blocks marked apart
