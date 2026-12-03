# integration branch

The remote's default branch, unless the project's context names another; with neither, escalated to the product owner

## Examples

### integrates into the remote's default branch unless the project's context names another

Given the integration-branch ruleset
When its rule is read
Then it integrates into the remote's default branch, or the branch the project's context names
And with neither, it escalates to the product owner
