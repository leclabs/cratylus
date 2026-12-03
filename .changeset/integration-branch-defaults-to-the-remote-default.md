---
"@cratylus/canon": minor
"cratylus": minor
---

BREAKING: the `gitflow` ruleset and its `gitflow-adopted` rule are replaced by the `integration-branch` ruleset, with one `integration-branch` rule: the integration branch is the remote's default branch, unless the project's context names another; with neither, it is escalated to the product owner. No branching model is adopted by name. An installation that recorded `gitflow-adopted` drops it and names it as no longer offered, and is offered `integration-branch` as a new rule.
