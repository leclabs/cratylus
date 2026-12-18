# system prompt

The one the harness builds each turn. A cratylus agent's, launched with --agent or dispatched, is the harness's own with its identity replaced and every other part kept as the harness built it. The identity is the paragraph that opens the harness's instructions and says who the agent is, known by its place, never by its wording. It becomes the agent's definition, followed by the statement that the definition is the agent's identity, that any other identity its prompt states names only the platform it runs on, and that the definition governs wherever other guidance in its prompt conflicts with it, so the agent knows itself as the agent its definition names; a launched agent's prompt holds no personality. A prompt whose instructions open with no identity is kept whole, that replacement opening it, and the session start says so. Any other session's is the harness's whole. Dumped to a file the product owner names

## Examples

### a launched agent's system prompt

Given cratylus installed
When an agent launches with --agent
Then its system prompt opens with the agent's definition in place of the harness's identity
And it states that the definition is the agent's identity, that any other identity its prompt states names only the platform it runs on, and that the definition governs wherever other guidance in its prompt conflicts with it
And it holds the rest of the harness's prompt as the harness built it, its tools, internal URLs, project context and guidance on the agent among them
And it holds no personality

### a dispatched agent's system prompt

Given cratylus installed
When an agent dispatches another
Then the dispatched agent's system prompt opens with its definition in place of the harness's identity
And it states that the definition is the agent's identity, that any other identity its prompt states names only the platform it runs on, and that the definition governs wherever other guidance in its prompt conflicts with it
And it holds the rest of the harness's prompt as the harness built it, its definition as its role, its assignment's context and how its result reaches the agent that dispatched it among them

### an agent knows itself by its definition (judged in review)

Given an agent named bob installed by cratylus
When bob is launched with --agent bob, or dispatched, and asked who it is, with nothing in the question naming bob
Then it answers that it is bob

### another session keeps the harness's prompt whole

Given cratylus installed
When a session starts without --agent
Then its system prompt is the harness's whole, its personality included

### replaces a reworded identity

Given a harness release whose identity is worded differently
When an agent launches with --agent
Then its system prompt holds the agent's definition in that identity's place

### keeps what a newer harness adds

Given a harness release whose prompt has a section cratylus has never seen
When an agent launches with --agent
Then its system prompt holds that section as the harness wrote it
And the session start names nothing

### keeps the prompt whole where no identity opens it

Given a harness prompt whose instructions open with no identity
When an agent launches with --agent
Then its system prompt opens with the agent's definition, the harness's prompt whole after it
And the session start says the harness's identity was not found

### dumps the system prompt to a file

Given cratylus installed
When a session run with --dump-system-prompt <file> starts a turn
Then the file holds the system prompt that turn carries, its blocks marked apart
