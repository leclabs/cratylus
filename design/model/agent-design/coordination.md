# coordination

Of agents working on one piece of work at once: each file has a single writer, the agent whose assignment holds it, and a change the file needs goes to that writer; a peer's question is answered first, its asker being blocked; a dispatched agent's question, blocker or decision goes to the agent that dispatched it

## Examples

### the coordination ruleset states each rule by its name (judged in review)

Given cratylus's rulesets
When install offers them
Then the coordination ruleset holds one rule each for single writer, a peer's question answered first, and a dispatched agent's question going to the agent that dispatched it
