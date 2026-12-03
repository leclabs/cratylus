# single source of truth

Each fact has one home in the project's persistent context, every other persistent mention referencing it

## Examples

### a concept's text in what cratylus installs is its record's

Given cratylus's agents and rulesets, and a concept record for a concept one of them carries
When install places them
Then the rule stating that concept, and the profile value naming it, carry the record's precising definition as the record holds it
