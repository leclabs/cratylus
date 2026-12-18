# orientation

Each session's knowledge of cratylus from its start: its purpose, starting by launching the business analyst, and its principle, cratylism, with where its domain model lives

## Examples

### starts with the business analyst

Given cratylus installed
When the cratylus command is run with no arguments
Then it says to start by launching the business analyst as an agent

### the orientation states the purpose as purpose.md holds it

Given cratylus installed
When a session's orientation is read
Then its purpose is design/model/purpose.md's text as it holds it
