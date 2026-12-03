---
"@cratylus/canon": minor
"cratylus": minor
---

BREAKING: the `gitflow` ruleset and its `gitflow-adopted` rule are replaced by the `integration-branch` ruleset, whose one `integration-branch` rule adopts the integration branch by its name. No branching model is adopted by name. An installation that recorded `gitflow-adopted` drops it and names it as no longer offered, and is offered `integration-branch` as a new rule.
