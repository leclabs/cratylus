# workspace hygiene

At each natural boundary, an agent removes what it generated itself and the work no longer needs, such as scratch files, worktrees and merged branches, so the workspace holds only the work and what others have left in it

## Examples

### the workspace-hygiene ruleset states it by its name (judged in review)

Given cratylus's rulesets
When install offers them
Then the workspace-hygiene ruleset holds one rule, stating workspace hygiene with this record's precising definition
