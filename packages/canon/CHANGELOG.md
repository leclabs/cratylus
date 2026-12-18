# @cratylus/canon

## 0.31.0

### Minor Changes

- 9caf8f9: Every role's register is the communication-style value `cratylic`, stated with the cratylism record's definition, so every agent's profile states the principle once and the personas inherit it from the business analyst. The communication-style value `technical`, the stance value `cratylism` and the rule `context-engineering-technical-register` are removed; the context-engineering ruleset holds nine rules. The maxim of quantity rule is described for every text: "Every text follows the maxim of quantity." The Cratylic context design rule carries no why of its own: cratylism's, in every agent's register, carries it.
- 3989ed5: The communication-style slot `rationale` and the values `decision-rationale` and `answer-only` are removed: cratylism, in every agent's register, decides where a rationale is needed, so no profile asks for one of its own. The communication-style slots are `register`, `density`, `attribution` and `ordering`, every one but `register` optional; kino holds `provenance-attribution` in the new slot `attribution`.

## 0.30.0

### Minor Changes

- fd569fb: Roles are independent of practice: a user story with its examples engages behaviour-driven development, whose rule is renamed `behaviour-driven-development`, the test engineer takes a `test-request` of a realization with no story or of a story's examples, and the tech lead's outcome reports its `work`, any work, where it reported a `story`.
- 17071da: A project's design homes reach the agents holding them: the business analyst's memory names the user experience (`design/ux`) beside the domain model, and the tech lead's names the architecture (`design/architecture`) and the architecture decision records (`design/decisions`), each value's text taken from its record under design; the tech lead's architecture-decision-record procedure takes that record's text too. The domain model's record moves to design, its key `design/domain-model`.
- 3bcf9eb: Install offers the rulesets `simple`, `coordination` (single writer, a peer's question first, a dispatched agent's question to its dispatcher) and `workspace-hygiene`, each stating its concept by its name; simplicity leaves the business analyst's stance, the rule `simple` being its one home; the software engineer's procedure lists test-impact-analysis.
- aa0dc5c: The tech lead states each concept once and lists every form it takes: `architecture-decision-record` is its memory alone, no longer also its procedure, and its assignment lists the `user-story` and the `task`. The assignment factor holds a set of values, and an agent's assignment contract offers every form of every value it lists as alternatives; the task's form, the software engineer's, is the tech lead's too.

### Patch Changes

- 07ffe4b: Backbrief, issue tracker, green-field and tailoring take their text from their records under agent design.

## 0.29.0

### Minor Changes

- 92b7ffa: A concept's text in every installed rule and profile value is its record's precising definition, composed from the domain model when canon is built: canon's build writes each record's Cratylic name and definition, and the ten context-engineering rules, the green-field rule and the profile values that carry a concept with a record take their text from it. The backbrief now opens with "the business analyst's to the product owner", and the issue tracker is "the project's own, where it has one: the business analyst's memory of the user stories, beside the domain model's of their meaning". The domain-model value is the record's definition, and where the domain model lives, `design/model/`, is the note on each memory entry that holds it.
- cecf92b: The team's dispatch depth is shipped and a short one escalated. The canon declares the dispatch depth its team needs, two: the business analyst dispatches a tech lead, who dispatches a software engineer, a test engineer or a code reviewer. A user installation raises a shorter omp `task.maxRecursionDepth` to 2 in the user's own settings and names the change, keeping one at 2 or more, or unlimited; a project installation leaves the setting and names raising it to 2 as the next step; a session starting under a shorter one names to the product owner that it falls short of the team's two. Uninstall leaves the setting as it stands.

### Patch Changes

- Updated dependencies [4c65b41]
- Updated dependencies [cecf92b]
  - @cratylus/schema@0.18.0

## 0.28.0

### Minor Changes

- 9d50296: The business analyst's memory holds the project's own issue tracker, where it has one, beside the domain model: its user stories and their state outlast a session there, as their meaning does in the domain model. Every persona over the business analyst inherits it.
- 04a525a: BREAKING: the `gitflow` ruleset and its `gitflow-adopted` rule are replaced by the `integration-branch` ruleset, whose one `integration-branch` rule adopts the integration branch by its name. No branching model is adopted by name. An installation that recorded `gitflow-adopted` drops it and names it as no longer offered, and is offered `integration-branch` as a new rule.

## 0.27.0

### Minor Changes

- 1f523cd: The business analyst's backbrief carries its moment and its source of intent: it opens each session and meets each new intent, stating its own profile's intent and then the product owner's, given by his words alone; a handoff, a recalled memory or a document read, at his request or not, states what holds and gives none of that intent. It acts on that intent without waiting, except at an escalation fork or with no intent given.
- 6d7c400: BREAKING: cratylus installs agents, rules and capabilities, and no skills. The seven skills (conceptualize, elicit, exemplify, formalize, materialize, probe and signify) are removed from the canon, the schema's `Skill`, `SkillExpression`, `SkillDeploy` and `CapabilityName`, forge's projection, and the runtime's skill-sourced capability configuration (`runtime.json`, `loadRuntimeConfig`). The principle and its moment are stated in the Cratylic context design rule.

  Install removes each skill an earlier installation placed, from the root it replaces and from the earlier deploy record, and names it as no longer installed: `skills: removed <name>, … , no longer installed` in its report.

  The Cratylic context design rule states its scope, every text an agent reads: a project's context file, an agent's profile, a rule, a dispatch's context and a concept record among them. The command's purpose reads "with its rules and capabilities".

### Patch Changes

- f5d73be: The context-engineering rule `context-engineering-context-sharing` states that a handoff goes to a worker as its assignment, self-contained, and that a session's continuity is the project's persistent context, so a session writes no handoff for its own successor.
- Updated dependencies [6d7c400]
  - @cratylus/schema@0.17.0

## 0.26.0

### Minor Changes

- 3374ff8: Every installed rule is stated by its Cratylic name, with a precising definition only for what the name leaves out and a why only where the name does not carry it. A rule's `why` is optional and its omp file carries a `Why:` line only when it has one. The conventional-commits ruleset becomes the one rule `conventional-commits-adopted` and established-libraries the one rule `established-libraries`; an installation that chose the earlier rules is asked about the new names.

### Patch Changes

- Updated dependencies [3374ff8]
  - @cratylus/schema@0.16.0

## 0.25.0

### Minor Changes

- 731dc1a: The `green-field` ruleset now holds one rule, `green-field`: existing work constrains only where declared. `clean-cutover` is a new ruleset of one rule, `clean-cutover`: make the change the work calls for and migrate every caller with it, removing what it makes obsolete, keeping compatibility with earlier forms only where it is declared a goal. The rules `green-field-declared-constraints` and `green-field-clean-cutover` are no longer offered.

  `cratylus install` over an installation whose recorded choice names `green-field-declared-constraints` or `green-field-clean-cutover` drops them from the choice and names them as no longer offered; on a terminal it asks about `green-field` and `clean-cutover` as newly offered. `--rules green-field,clean-cutover` takes them.

  The business analyst's stance names green-field ≜ existing work constrains only where declared, and so do the personas over it.

  `@cratylus/canon`'s `RULESETS` lists `green-field` and then `clean-cutover`, last.

- 36a3697: Only the business analyst writes the domain model. On omp, `cratylus install` places `extensions/cratylus-reach.ts`, which refuses a write to `design/model/` by a subagent of any other agent (omp's own agents included) and by a main session started with `omp --agent` as any other agent of cratylus; the refusal says to raise a meaning question to the business analyst. The product owner's own session is never judged. `write`, `edit` and `ast_edit` are judged by the paths they name, and no other tool is: the tools that read pass, and `bash` and `eval` pass whether they read or write.

  `@cratylus/schema` adds `ProtectedPath` and the optional `Agent.writes`. `@cratylus/canon` adds `PROTECTED_PATHS`, gives the business analyst the action scope `write-domain-model`, and copies its protected path onto the business analyst and every persona over it as `writes`. `@cratylus/forge` adds `OMP_REACH_MODULE` and `ompReachExtensions`, and omp's `launchSurface` emits the reach module beside the dispatch isolation module.

- f678e1e: A user story names the concepts it replaces, the business analyst's decision: the tech lead's user story and the software engineer's task carry an optional `replaces`, each concept as `<context>/<concept>`, none of a replaced concept's meaning carried over, so its realization is deleted whole, its code, every test of it and their fixtures, and built anew from its examples; every other concept the story touches has its realization changed in place. The tech lead's task with no story carries none. The tech lead's memory is the domain model alone.

  `cratylus model check` fails for an example more than one acceptance test names, one failure naming the example and, as `tests`, every test naming it (`<path>:<line>`): an example binds exactly one acceptance test, which records its realization.

- ada96eb: The `gitflow` ruleset holds one rule, `gitflow-adopted`: the project follows gitflow, adopted by its name, its integration branch `develop` unless the project's AGENTS.md names another; a missing integration branch is escalated to the product owner. The rules `gitflow-main-and-develop`, `gitflow-feature-branches`, `gitflow-release-branches` and `gitflow-hotfix-branches` are no longer offered.

  `cratylus install` over an installation whose recorded choice names any of them drops them from the choice and names them as no longer offered; on a terminal it asks about `gitflow-adopted` as a newly offered rule. `--rules gitflow` or `--rules gitflow-adopted` takes it.

### Patch Changes

- Updated dependencies [36a3697]
  - @cratylus/schema@0.15.0

## 0.24.0

### Minor Changes

- d7b58b5: Offers the context-engineering ruleset: ten principles of context engineering, each adopted by its Cratylic name with its precising definition.

### Patch Changes

- 1eb7696: Source comments, the projected omp session module's comments and the package READMEs state what holds now, its rationale included; version control keeps what changed.
- Updated dependencies [255d244]
  - @cratylus/schema@0.14.1

## 0.23.0

### Minor Changes

- 67df142: Each canon value, role description and skill description now states only cratylus's departure from its name, and nothing as a prohibition. Twenty-three values are invoked by their name alone — the action scopes `none`, `run-checks`, `commit-own-paths` and `edit-own-outputs`; the autonomy `principal`; the communication style `provenance-attribution`; the expertise `research-investigation`, `software-delivery` and `specification-by-example`; the guardrail `accountability`; the models `fast`, `frontier`, `low`, `medium`, `high`, `xhigh` and `max`; the objectives `correctness` and `review-accuracy`; the perception scopes `outside-research` and `work-product`; and the stances `dry` and `user-centered` — and the stance `llm-native` keeps only "writes for a model reader: clear, direct, explaining why". The guardrail values `never-repairs` and `no-implementation` are removed (breaking: a profile importing either no longer compiles); the code reviewer no longer holds `never-repairs`, its deliverable, a code review naming each finding, carrying what it hands back. The software engineer's description is "Realizes one task and hands back one change."; the `signify` skill's description asks for "an established term wherever one covers it", and the `materialize` skill's description no longer says "never restating them".
- bbf86c0: The business analyst's stance invokes conceptual thinking by its name alone. The stance value `conceptual-elevation` ("works at meaning and design") is removed; `conceptualThinking`, text `conceptual-thinking`, takes its place.
- c4c9c3a: The density every agent that held `maintenance` reads is now `convergence`, by its name alone. The communication-style value `maintenance` ("a peer's density, in the notation that peer works in"), which named the opposite of its concept in Communication Accommodation Theory, is removed; `convergence`, text `convergence`, takes its place for the tech lead, the software engineer, the test engineer, the code reviewer, mav and nico. The stance value `llmNative` (`llm-native`), which no agent held, is removed. The schema's comments on `Repertoire` quote the `cratylism` axiom as it now stands.
- 00bf8c0: A role holds a RAPID letter only in the decision classes it has a part in, and its agent text lists only those. The decision-rights value `–` is removed, every decision-rights slot is optional, the software engineer lists only realization (`P`) and the business analyst no longer lists constraint, realization or verdict.

  Five values keep only their departure: `backbrief ≜ in the industry's terms`, `handoff ≜ with the evidence that earns its result`, `own-task ≜ with its user story's examples`, `reports ≜ in concept terms` and `personal ≜ reserved for ipseic agents`. The code reviewer is described as "Reviews one change against its user story's acceptance criteria and examples, and hands back one code review."

  The skills state their laws by what holds, with no contrast clause: signify's term assignment is injective within each context, a rejection is evidence about what the name fires, and a name freed from one concept is fit for another once it covers it; exemplify's sources are the material the distinctions are drawn over; probe's priors are unpacked from the term with its context's name and subject, a mint is settled through signify, a probe is measured as a family over the reader's knowledge, the frame is varied across runs, every candidate is swept with the winner included, and a mint is the last resort; formalize extends its notation table with a new symbol and is described without "no prose that explains"; materialize's cite-by-ref stores the factor terms and a canonical form is minimal; conceptualize is described without "it decides no term and no form"; signify's verbatim artefact has its Cratylic names settled.

  The commit-discipline rule commits at each natural boundary as you go, so finished work is in the history as soon as it is finished; the green-field rule's reason reads "What happens to exist is history; reading it as a constraint carries its accidents into every new piece of work."

- 6bcc373: Decision rights are invoked as RAPID by its name. A factor's metadata may now name the framework its values are the terms of (`framework`), and the projected agent text names it once, at the factor's heading: `### decision-rights (RAPID)`. Canon's decision-rights values `D`, `I`, `R`, `P` and `A` are now bare letters, carrying their meaning by RAPID's name. The slots' precising definitions are unchanged.
- 26544af: Every agent's register is `technical`, by its name alone: each established term is named, never explained. The communication-style value `plain`, the residue of the retired layman register, is removed, and `technical`, text `technical`, takes its place for every role and persona. The communication-style value `convergence` is removed with it: the technical register carries the density between peers, so the tech lead, the software engineer, the test engineer, the code reviewer, mav and nico hold no density value.

### Patch Changes

- f8414f7: The prime principle each signification skill opens with invokes `cratylism` by its name, which carries the naturalist thesis: a Cratylic name is FOUND, and coined exactly where no established term covers the concept, and the carry clause reads `intrinsic`. The fresh read in signify and probe is stated as reading the term with its context's name and subject only, probe's still an open question.
- 675f849: `ship-show-ask`, `architecture-decision-record`, the `plain` register, the `backbrief` deliverable and the `generative-video` expertise are invoked by their names alone. Their glosses restated what the name, or a value the same agent already holds, carries, or carried this repository's own convention into every project canon is installed in.
- 831743c: The `honesty` guardrail is invoked by its name alone. Its gloss, "calls what is not recorded unknown", is gone, so no agent is primed to treat what no record states as unknown.
- 86a21e0: The last glosses that restated their name are cut to cratylus's departure. The `parsimony` and `delivery` objectives are invoked by their names alone. `ship-show-ask` reads "Ask, by the product owner"; `architecture-decision-record` reads "edited in place when its decision changes"; the `plain` register reads "in the context's own terms"; and the `examples` assignment reads "to bind".
- Updated dependencies [c4c9c3a]
- Updated dependencies [6bcc373]
  - @cratylus/schema@0.14.0

## 0.22.0

### Minor Changes

- 41c216f: Each agent invokes its industry role by name and states only cratylus's departures from it, each by its Cratylic name with a precising definition only where the name leaves a symmetric difference. No agent holds behaviour-driven development as a procedure any more: the project adopts the practice by its conventions. What the industry's role already carries by its name is no longer restated (among others a tech lead's software delivery, a code reviewer's code review, a test engineer's test-first, each engineering role's drive, expertise and engineering stances, the guardrails its decision rights already imply). The departures kept follow the domain model: decision rights as one RAPID letter per decision class, every agent's autonomy as mission command, reach open by default, the domain model as living documentation in `design/model/` held in memory, a user story free-form and unestimated, sign-off by default on each user story and its examples before its build and on each release, Ship/Show/Ask's Ask as the product owner's review before a change joins, tailoring per user story by its risk, and architecture decision records as one standing file per decision, which the tech lead now keeps. The business analyst's deliverable is a backbrief, in the industry's terms, until the product owner concurs, replacing its report, and its register is plain rather than layman. nico is restated in Cratylic names, giving each concept its Cratylic name with a precising definition only for the symmetric difference that remains; its cold-reader stance is retired.
- 87a0501: The `cratylus` command offers using cratylus only: `install`, `uninstall` and the capabilities (`model`, `versionSkew`). Its help, its no-argument output and its README list nothing else, and `install` always installs the canon the command is built with.

  BREAKING CHANGE: the commands `init`, `add`, `compose`, `project`, `deploy` (with `deploy --check`), `explain` and `catalog` are removed, and with them the `Corpus authoring:` help group; each is now refused as an unknown command. `cratylus.config.ts` is read by nothing: `install` no longer reads one from the working directory and always installs the bundled canon, refusing only when mounted with no canon at all. The `cratylus` package has no library entry any more, so `defineConfig` (and `CratylusConfig`) are gone from `cratylus` and from `@cratylus/forge`, together with forge's `./config`, `./deploy` and `./validate` subpaths (the config loader and scaffold, render-tree deploy and its drift check, `scaffoldProject`, `writeRenderTree`, the cold-read driver), and `@cratylus/forge/catalog` loses `enumerateCatalog`, `shortlex` and `CatalogEntry`. `projectorCommands` returns the two commands as one list and takes the canon as `canon`; `usageExitCode` is removed. `@cratylus/schema` drops the `deploy-bin` and `deploy-check-drift-code` projection facts and `SkillDeploy.assets`, which only the removed deploy read. `@cratylus/canon` no longer carries the `create-agent` and `create-skill` skills: the `cratylic-context-design` practice keeps its other skills, and an install no longer places those two. A project installation over an earlier render tree in `.cratylus/<harness>` is still refused: move that tree away, and install again.

- 9a8582e: `cratylus install` offers the `behaviour-driven-development` ruleset, first among the canon's rulesets and taken or left like every other. It holds one rule, `behaviour-driven-development-adopted`: "This project practises behaviour-driven development.", because the practice's name carries it whole, each role's participation included. Taken with `--rules behaviour-driven-development`, install places `rules/behaviour-driven-development-adopted.md`; without a terminal and without `--rules`, it places no rule and lists the six rulesets offered. `Rule.convention` is renamed `Rule.statement`.
- 85e6484: The business analyst holds each value by its Cratylic name. `decisive` takes its established meaning, bare. `rectify` becomes `rectification-of-names`: every input, the product owner's included, to industry-standard terms and domains. The coined `convergence` retires, and with it the business analyst's density; the communication style's density slot is optional. The memory `domain-model` is `design/model/` alone.
- 0f98ee3: Canon's agents are the industry roles of behaviour-driven development: `business-analyst`, `tech-lead`, `software-engineer`, `test-engineer` and `code-reviewer`, with the personas mav, nico and kino over the business analyst. They are the canon's only agents, and its role profiles are exactly `businessAnalystRole`, `techLeadRole`, `softwareEngineerRole`, `testEngineerRole` and `codeReviewerRole`. Each profile states only its departures from the industry's reading of the role; every agent reads the domain model, `design/model/`, and names the person it serves the product owner. The handoffs are shorter: a user story is `{story, slice, why, acceptanceCriteria, outOfScope, examples?}`, a task `{task, story?, goal, changes, done}`, the outcome `{story, joined, criteria, meaningQuestions, followUps}` with no cost, and the test engineer hands back acceptance tests `{story, tests: [{example, test, seenFailing, passes?}]}`; an example is named `<context>/<concept>` or `<context>/<concept>: <example name>`. The plugin carries agents, skills and rules.
- 2e91395: The canon names its units in the design's terms. The values' directory moved from `src/dimensions/` to `src/factors/`, and the plugin declares it as `factors`. Renamed exports: `Dimension` → `Factor`, `DIMENSION_NAMES` → `FACTOR_NAMES`, `SetDimension` → `SetFactor`, `RequiredDimension` → `RequiredFactor`, `RoleCell` → `RoleProfile`, `HookCell` → `HookDeclaration`; tooling's `fragmentToMarkdown` → `valueToMarkdown`. The manifest's slot entries carry `correction` instead of `gloss`. The texts the canon installs (values, roles, personas) now say term, correction and semantic gap where they said sign, gloss and residue.
- 1c51eec: nico holds the established `cold-reader` stance for the practice's cold read, beside `analytical` and `zero-trust`, and reaches for each concept's Cratylic name through the `cratylism` stance of the business analyst it is a persona of. Its stance holds no coined values. The agent's description is unchanged.
- 0df8f19: The domain model is plain files in `design/model/`, checked by the model check: `cratylus model check`, in omp the tool `model_check`. The command offers `install`, `uninstall` and exactly two capabilities, `model` and `versionSkew`; the runtime's `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` are `model` and `versionSkew`, and every capability tool only reads.

  - `@cratylus/runtime` exports from `.` the capabilities' explanations (`MODEL_CHECK`, `VERSION_SKEW`), `explain` and the command's self-description; `./runtime-config` holds the runtime configuration and the installation's root and scope. Its subpaths are `.`, `./main`, `./bin-name`, `./capability`, `./runtime-config` and `./package.json`.
  - A build projects the agents, skills and rules, and install places them, the extension and the installation record in the owned root, and nothing else.
  - The cratylus omp extension is emitted whenever the harness adapter has one (`HarnessAdapter.capabilitySurface`), and it alone carries the capabilities to the harness.

  BREAKING CHANGE: a script or import using a command, tool, export, subpath or installed file not listed above must drop it.

- 42049b7: The model check: `cratylus model check` checks the domain model, plain files in `design/model` of the repository holding the working directory, and binds each of its examples to the acceptance test that names it. A concept record is `<context>/<concept>.md`, its `# term`, its correction and optionally `## Examples` of `### <name>` (or `### <name> (judged in review)`) over Given, When and Then lines; an acceptance test is an `it(`/`test(` whose title is exactly `<context>/<concept>: <example name>`. It prints its report as JSON on stdout, `{model, passed, failures, warnings}`, and exits 1 when anything fails: a malformed record or context, an example no acceptance test names and not judged in review, or an acceptance test naming an example the model does not have. Implementation leakage in a record and history recounted in its correction are warnings, never failures. With no `design/model` it refuses on stderr. `cratylus model --explain` explains it, and the omp extension offers it as the tool `model_check`.

  `@cratylus/runtime`: `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` gain `model`; `@cratylus/runtime` exports `MODEL_CHECK`. The orientation starts with the business analyst (`omp --agent business-analyst`), and its theory points at the domain model of cratylic context design. The repository's `pnpm check` ends with the model check.

- c82a25d: The seven skills of cratylic context design (conceptualize, elicit, exemplify, formalize, materialize, probe, signify) say in their descriptions what each is for and when to reach for it, in the pattern's own terms (term, Cratylic name, semantic gap, missing and spurious meaning, correction, cold read), with no notation and nothing of how cratylus builds them (decision 0334). Their bodies keep their procedures with the design's terms: signify's `residue(n,c)` is now `gap(n,c)`, the semantic gap of n for c read in κ(c) (missing meaning ∪ spurious meaning, cited `@ cratylic context design`), and `cratylic(c)`, the Cratylic name of c, is the term of smallest semantic gap; a concept enters a text as its term with `correction(c)`, its missing meaning stated and its spurious meaning stated denied, the term alone when the correction is empty; the cold-decode oracle is now the cold read, and a sign or signifier meaning a name is a term. Only what the design defines (the semantic gap, the correction, the cold read) is cited to it; exemplify's warm decode, `coldpass` and `K`, and probe's `K`, are the skills' own.

  Every concept is held to its Cratylic name, in a user's project as in cratylus's own: the limit to the core agent dimension names and values is gone from every body. signify's `dom(τ)` is every concept the text carries, a concept its domain already names takes that established term, found and never coined, its cold read confirming it, and a concept is no longer excluded for being outside that vocabulary; exemplify's `valid(k)` requires the cold pass of every piece, and its `core` is gone; formalize names every entity and operation by its term through signify. materialize writes a primitive concept as its term with its correction, the term alone where the correction is empty, never restating what the term carries, in place of the term with the concept's whole meaning; composites stay by reference.

  A term need not read exactly as its concept to name it. signify's `covers(n,c)` holds when n, read in κ(c), addresses c, so its gap can be closed by a correction supplying the missing meaning and excluding the spurious, without excluding n's core meaning. `Est(κ)` is the terms established in κ's domain. `cratylic(c)` is the established term covering c of smallest gap (then `|n|`, then n), so a coined name never beats an established one; a mint, which lies outside `Est(κ(c))`, only where no established term covers c, and the concept is excluded, logged, when no mint covers it either; `correction(c)` closes `gap(cratylic(c), c)`. A rejection binds a term that does not cover; the exact fit `circ` stays only in the misattribution law and nowhere selects a name. probe's `experiment(c)` narrows the candidates to those covering c read amid them, and `crystallize` settles `cratylic(c)` on the experiment's established covering candidate of smallest gap; a mint is settled through signify, never crystallized.

  The prime principle the skills open with states cratylism as the design holds it: names natural to the model, whose semantic space is the universe of discourse; each concept takes its Cratylic name, the term of smallest semantic gap read in its bounded context, which intuition proposes and a cold read confirms, found and never coined unless no established term covers it; its correction beside it, each side of the gap once; a kept name short of it recorded as such. It no longer cites the residue or the oracle, nor scopes itself to the corpus's core agent dimension names and values. The canon README says the same.

- 81e83bc: Profiles name the practice's concepts by their bare terms: a factor value or note naming a concept of `behaviour-driven-development` keeps only cratylus's departure from it. The tech lead, software engineer, test engineer and code reviewer roles and the `integrate` action scope are their bare terms; the business analyst's role keeps that its domain model is `design/model/`, the `domain-model` perception scope and `write-domain-model` action scope keep only `design/model/`, and the `outcome` deliverable keeps only that its evidence is in the design's own terms. The tech lead's Ship/Show/Ask and mission-command notes, and the business analyst's sign-off note, are gone.

  omp's SKILL.md front matter writes the skill's `name` and `description` as quoted YAML, as agent definitions already do, so a description holding `: ` parses back to itself.

- b8158fc: A term's precising definition is called by its name. `Slot.correction` becomes `Slot.precisingDefinition` and `HookDeclaration.correction` becomes `HookDeclaration.precisingDefinition`; the canon's manifest gives each decision-rights slot its precising definition under the new field. Rendered agents are unchanged.
- 4958b21: The person cratylus serves is called the product owner everywhere, never the operator: in the elicit skill, the `install` help and refusals, the READMEs and the code's comments.

  **Breaking.** The canon's lifecycle moment `operator.consult.pre` is now `product-owner.consult.pre`, and `@cratylus/forge`'s exported omp bindings (`canonicalActToOmp`, `ompBindingOf`) know it only by the new name. A hook bound to `operator.consult.pre` must now name `product-owner.consult.pre`.

- e712ceb: Every shipped agent's profile states only its departures: each value's correction and each slot correction keeps only what the value's term, read cold in its domain, leaves missing or makes spurious, and a value whose term needs no correction is its bare term.
- 34268dc: The skills and their prime principle speak Cratylic context design in the domain model's terms. A Cratylic name is the term whose meaning, read in the concept's domain, has the smallest symmetric difference from the intended concept, and it enters a text with its precising definition, which states what the name lacks and denies what it adds. In signify that is `Δ(n,c)` (with its two sides, `lacks` and `adds`) and `precising-definition(c)`; probe and materialize cite them from signify. The descriptions of exemplify, formalize, materialize, probe and signify say the same. The semantic-gap wording (semantic gap, missing and spurious meaning, correction) and "universe of discourse" are gone: the model's semantic space, which already fixes each name's meaning, says it. Each skill's laws and behaviour are otherwise unchanged.

### Patch Changes

- 86b9f42: Canon's agents carry no `reconstitution` procedure or memory: the business analyst and the tech lead keep `source-of-truth` and `working` memory. The runtime's README describes the model check as holding the domain model to its acceptance tests.
- 2e59765: The canon's agent descriptions and its README name the domain model, `design/model/`.
- fb58bf7: probe's `free` law is read against the bounded context a term is read in, whatever project the skill is used in: a head `h` is free in `κ` when no other concept of `κ` already has `h` as its term (`τ`, cited from signify). nico's expertise is `terminology`, terminology work as cratylic context design practises it, finding each concept's Cratylic name in the bounded contexts it is given, its correction beside it; it replaces `semantic-addressing`, and nico's description and the README no longer name cratylus's own canon as nico's expertise.
- c21bbed: The installed canon texts keep their meaning in the design's terms: signify gives the term assignment its own symbol `τ` so `term(k)` stays the record's field, materialize binds `(term(c), k, x)` where it held the old anchor's letter, and the package description includes the factors' values.
- 7fd4af9: READMEs and source comments cite the standing decisions by their records in `design/decisions/`, by file name.
- 23826e9: The READMEs document the domain model as plain files in `design/model`, one per concept, and the model check (`cratylus model check`, the tool `model_check`) that binds every example to its acceptance test.
- fee3ce2: The canon speaks the article's terms. The prime principle, the canon reference and the probe, signify, exemplify and formalize skills now say a fresh reading where they said a cold read. Probe calls its control pole `fresh`, a separate model process that holds nothing of the project; exemplify's check is `R_fresh` and `freshpass`; the operator lexicon's flag is `freshVerified`. Wherever the precising definition is defined (the prime principle, the canon reference, signify's `covers` and `precising-definition`), it states what holds: it supplies what the name lacks and narrows what it adds, where it used to deny what the name adds. The source comments in forge, schema and runtime say symmetric difference and fresh reading where they said semantic gap and cold read.
- 56385af: The tech lead's `management-by-exception` autonomy is its bare term.
- 53f1bba: nico's expertise is terminology work as cratylic context design practises it, finding each concept's Cratylic name, its correction beside it, in the bounded contexts it is given. The canon README names the discipline cratylic context design, and the package keywords say `cratylic-context-design`.
- edfae61: The skills of cratylic context design and the canon's reference speak the design's terms. A concept record reads ⟨meaning, term, factorization⟩ in conceptualize, signify, exemplify and materialize; signify's naming function is `cratylic(c)`, the Cratylic name, and a concept's assigned name is `term(c)`, gathered in `Terms`; formalize calls a block's prose beyond its symbols its `commentary(B)`; exemplify's manifest records an `idea_meaning`, and probe speaks of the installed canon and of project knowledge. No skill's procedure or law changes.
- 54989e1: The test engineer's description names only its interface: it writes an acceptance test for each example and reports whether the realization passes, the workflow its industry role already carries left unstated.
- Updated dependencies [a59e469]
- Updated dependencies [87a0501]
- Updated dependencies [9a8582e]
- Updated dependencies [7fd4af9]
- Updated dependencies [ff7723e]
- Updated dependencies [53f1bba]
- Updated dependencies [b8158fc]
- Updated dependencies [4958b21]
- Updated dependencies [e8c2123]
- Updated dependencies [d2c0e9d]
- Updated dependencies [5405787]
  - @cratylus/schema@0.13.0

## 0.21.0

### Minor Changes

- a3bc415: Every cratylus agent now shows a mark of its own when launched, and no two share one. The six role holders gain theirs: architect 🏛️, lead 🧭, builder 🔨, reviewer 🔍, check-writer 🧪 and illustrator 🖍️; kino 🎬, mav ✈️ and nico 📐 keep theirs.

## 0.20.0

### Minor Changes

- 4c85b6e: Agents are judged in real use, so the mechanisms that policed an agent's act or text are removed, with nothing in their place.

  - The omp extension no longer strips omp's own system prompt for a session launched with `omp --agent <name>`: the declaration follows omp's prompt whole, and no notice of removed sections is shown. A dispatch from `eval` code is no longer warned of, and neither is a dispatch or launch whose assignment misfits its agent's form. Every turn still shows the assignment form of each agent that takes one, and every session start still reports version skew.
  - The omp extension no longer says, at session start, that its process runs a module an install has since replaced.
  - `@cratylus/schema` no longer exports `checkAssignment`, `assignmentIn` or `ContractCheck`; `JsonSchema` and `AgentContract` stay.
  - Canon no longer ships the `deploy-drift-notice` hook, its committed target or the `project:targets` script that regenerated it, and declares no plumbing. `cratylus deploy --check` is unchanged.
  - Canon no longer ships the `introspect` skill; the `corpus-authoring` practice carries the rest.
  - `cratylus optimize`, which checked the accept laws on a plan an agent wrote, is removed, with the exemplify pipeline behind it (`exemplify`, `optimize`, `elevateAgent`, `renderAgentVector`, `renderSkillCell`, the register classifier and their types).
  - `@cratylus/forge/validate` keeps only the cold-decode oracle's driver (`decodeCold`, `nonceControl`): the static accept legs, the residue grammar, the formal-block lint and the `Policy` shape are removed.
  - Canon's corpus-text gates are removed: reader density and reach, symbols, the symbol probe gate and symbol altitude with their tooling, formal-block self-sufficiency, skill shape, cratylism file naming, boundary binding, the cell gloss census, the hook boundary gate with its byte-lock, structural parsimony, the meta-gate that classified every test, and the source lints `authored-source-is-text` and `positional-path`. Forge's signification-marker scan and its story coverage suites go too, as do the simplification checks, the catalog re-cut's sign-off-gates and example checks, and the reply-discipline examples.

- cf853ad: Each agent's text states what it is and does, once and positively; no instruction carries a countermeasure against a failure never seen in use.

  - Canon rewords the architect's role and the `reconstitution` procedure and memory, `source-of-truth`, `honesty`, `decisive`, `conceptual-elevation`, `layman`, `bottom-line-up-front` and `read-back` values. The architect drops its role and reconstitution notes, takes a new `rectify` note, and holds `decisive`, `conceptual-elevation` and `bottom-line-up-front` at their factors' default level rather than fixed.
  - Canon rewords the lead, reviewer, builder and check-writer roles, the `no-implementation`, `append-only`, `never-repairs`, `fixed-acceptance-criteria`, `input-untrusted` and `privacy` guardrails, the `orchestrator-workers` procedure and `management-by-exception` autonomy, each as what it does and who does what it leaves; the reviewer's description and held-out-examples notes, the lead's `ship-show-ask` note and the architect's `read-back` note say the same positively, and the lead drops its `decisive` note. No factor's default level is `fixed` any more, so no agent's text carries "(fixed)".
  - The concept journal presents `design` as the read that recovers the design at a session's start, with `state` as its short summary, and its record as beginning at the journal's start.
  - The persona Protocol is removed: canon no longer exports `personaProtocol`, `Agent` loses `persistence`, and an agent declaration no longer ends with a `## Protocol` section. Persona drift is judged by the operator in real use.
  - The omp extension no longer adds the session-start reconstitution note, the "Meaning: yours" note or "The records" note to a launched session's prompt; every turn still carries the assignment forms.

- c6289da: A cold read gives the reader the sign with its bounded context's name and subject and nothing of the intended concept (decision 0305). `@cratylus/forge/validate` exports `BoundedContext` (`name`, `subject`), and `DecodeOpts` requires a `context`, which `decodeCold` and `nonceControl` send to the isolation script. canon's `cold-oracle.sh` requires `--context-name` and `--context-subject` and puts both in its mood-neutral prompt, isolation unchanged; canon's `decodeCold` and `nonceControl` take the context from their caller, and `corpusContext` in `tooling/cold-oracle/policy.ts` declares the context the corpus's own cells are read in. The symbol probe gate's obligations and readouts carry their bounded context: `obligationsOf(context, cell, formalBlock)`, `ledgerKey(context, cell, symbol)`, and a readout recorded in another context leaves an obligation `needs-probe`.

  A persona states its overrides and extensions of its role, and the canon no longer calls them its residue: the exported type `Residue` is now `Overrides`, `persona(over, overrides)`, and the canon README says the same. Persona composition is unchanged.

- a19139a: cratylus ships rulesets: standard working conventions, each rule stating its convention and why it holds, placed where omp applies them in every session of every project.

  - Schema replaces the `RuleCell` source-cell shape with `Rule` (name, description, convention, why) and `Ruleset` (one convention's rules under its own name); an `AgentPlugin` offers `rulesets`.
  - Canon offers five rulesets: `gitflow`, `conventional-commits`, `commit-discipline`, `established-libraries` and `green-field`, exported as `RULESETS`.
  - Forge projection takes `rules` (rule names, default none) and renders each chosen rule to `rules/<name>.md` with `alwaysApply: true` front-matter; the owned root places them there, where omp loads a plugin's rules. The projected tree reports the declared `rulesets` for an install to offer. A name that is no declared rule, or a rule name two rulesets share, is refused.

### Patch Changes

- a33be54: The concept journal is the only home of cratylus's conceptual model, and INTRODUCTION.md is its entry point. The five static root documents (canon, vision, model, engine and architecture) are deleted, and no README or source comment points at them any longer. The repository's `AGENTS.md` is now a plain hand-authored file that sends a session to INTRODUCTION.md and the concept journal; canon's `repo-preamble` rule cell, its projection to `AGENTS.md` and the byte-lock that held them equal are removed, so `project:targets` regenerates hook targets only. The ground-conformance gate, which read the model document, is removed, and the cratylism gate no longer looks for those document names.
- ef043a5: The canon states its first principle with every sign read in its bounded context (decision 0304). The `cratylism` axiom takes σ*(c) as the sign of smallest residue, the workflow's residue, read in the bounded context of c and found by the cold-decode oracle, and every other term as the industry's own in its context. The `signify` skill reads what a name fires and decodes in a context, `fired(n, κ)` and `dec(n, κ)`, declares κ, the bounded context a concept is read in, takes σ* as the smallest residue in κ(c) with the length tie-break and the mint fallback kept, holds α injective within each context, pairs each anchor with its context in `Anchors`, coalesces and orders concepts by context too, and cites the workflow's residue rather than defining it; its description says one name ⇔ one concept within its bounded context. The `probe` skill reads a signifier with its context's name and subject, no sibling and no menu, in every law, the cold pole included. The cold reads of `exemplify` and `introspect` give the fragment or sign with its bounded context's name and subject and nothing of its intent. The `cold-decode-oracle` stance asks a reader given the name with its bounded context's name and subject, and nothing of the meaning, and keeps the name whose reading leaves the smallest residue against the meaning; `semantic-addressing` and nico's description invoke a concept read in its bounded context, and nico keeps the name a reader given the name with only its bounded context's name and subject decodes as meant. No sign is renamed and no behaviour changes.
- 22c6a6c: Where the canon speaks of a sign's fitness or the principle's scope, it reads the sign in its bounded context and measures it by the workflow's residue. signify's rule for a concept outside `dom(α)` is stated over sign-in-context pairs: no `⟨n, κ(c)⟩ ∈ Anchors` is assigned it. create-skill's `green` reaches the sign of smaller residue in its context rather than "the fitter sign". The package description and README speak of each optimal-signifier in its bounded context. Wording only: no sign renamed and no behaviour changed.
- 98c6546: Source comments, doc comments and test titles no longer cite the deleted root documents by bare name (vision, model, engine, architecture) or quote them as authorities, and no longer carry prescriptions taken from them; they explain what the code does.
- Updated dependencies [4c85b6e]
- Updated dependencies [a33be54]
- Updated dependencies [cf853ad]
- Updated dependencies [98c6546]
- Updated dependencies [a19139a]
  - @cratylus/schema@0.12.0

## 0.19.0

### Minor Changes

- 0e7e3be: Where the operator has asked to review a change before it joins, the operator's review is that change's review (decision 0292): it is Ask with the operator as its one reviewer, held-out examples included, and no agent reviews the change as well. The lead's role states that it has no agent review such a change and holds the operator's review as its gate, and its `ship-show-ask` note that no agent reviews that change, which joins only once the operator signs it off. The reviewer's role and description end that it never reviews a change the operator has asked to review itself. Held-out examples are withheld from builders and taken directly by whoever reviews, a reviewer or the operator; the reviewer's notes keep that it takes them from `design/held-out/`, never through the lead. The lead's story contract's `review` field says the same of the operator's review.

### Patch Changes

- 21ad8b1: A persona owns no context's meaning: the architect role owns the conceptual model of every context it is given, the corpus included. nico's description no longer names it for the corpus's concept space and the cold-decode oracle but states its expertise in the corpus and latent lexicography; kino's and mav's no longer claim to hold contexts but state their expertise, film production and generative video, and software engineering. The canon README states the ownership, and the BLIND cold-oracle leg is the architect's canon review rather than nico's.
- 95f122e: The delivered agents reconstitute from the design state (decision 0294). The `reconstitution` procedure reads the design state of each context it touches and of the delivered workflow first, then the standing decisions its work needs, then the work in flight from the project's version control and the lead's outcomes, and reads back the current design, then what is open (competing versions and open decisions), then the stories and tasks in flight. The `concept-journal` perception scope is the recorded design per bounded context, with decisions of realization read apart. The architect settles each meaning question on sight, records each ruling of meaning, one applying the design included, as a concept version with its reason before reporting it, never as a decision, works from the records and its delegates' returns, never from the built work, and renders its read-backs in plain words from the design state.

  The omp session-start note names the design state of each touched context and of the delivered workflow, then the standing decisions, never an overview or cuts; its read-back is rendered in plain words from the design state. The per-turn meaning note says a ruling of meaning is recorded as a concept version with its reason, never as a decision.

  The `frontier-other-family` model value keeps its fallback (decision 0244): the strongest of another model family than the builders' where one is available, any available model otherwise. The omp `--agent` flag starts the session as the agent definition omp discovers by that name.

  The delivered agents, their assignment and deliverable forms and the omp harness notes name the restated concepts by their established names (decision 0296): user story, code review, handoff, hold point, delegation of authority, conceptual model, work product, agent harness, agent definition, persona drift and version history. Four values take the new sign as their own: the assignment `story` is now `user-story`, the deliverable `review` is now `code-review`, the perception scope `work` is now `work-product` and the stance `proportionate` is now `tailoring`; the forms' field keys are unchanged.

  The delivered text names the residue (decision 0302): the `signify` skill's `residue(c)` is the symmetric difference between a concept's meaning and what its anchor fires, what the anchor doesn't fire stated in the body and what it fires that the concept lacks entering the body denied. The delivered agents carry the values the workflow's role concepts no longer state: the `conceptual-integrity` objective is named in Brooks's sense; the architect's `rectify` restates every input, the operator's included, in the most precise established name and reads it back where the restatement differs; the lead never writes a change itself; the builder writes the tests its change needs.

  The lead holds management by exception as its own autonomy value (decision 0303): the new `management-by-exception` value, in PRINCE2's sense, runs work within its tolerance, the user story's rough cost, and raises a forecast past it to the level above, never pushing on; no other agent carries it.

## 0.18.0

### Minor Changes

- 7763b8f: The architect's and lead's values hold by scope (sign-off-gates). Decision rights gain an optional `sign-off` slot, the operator's class of decision at its gates, whose gloss names them: a story's read-back, a story's plan read-back, a change the operator has asked to review before it joins, release, a fork that is irreversible, about value or beyond the architect's competence, and any gate the operator calls. The architect and lead state it as recommends, putting their handovers up for it and taking it only where delegated authority grants it. Both are principal over what each decides, human-in-the-loop at the operator's gates, human-on-the-loop between gates and at a gate whose sign-off is delegated, and mission-command between gates; each is decisive on the decisions it owns. A gate is a hold point the work does not pass without the operator's sign-off; at one whose sign-off is not delegated, its holder's reply ends with the sign-off it waits on. The architect's optimize stops at the next gate; it rectifies every input, the operator's included, reading the restatement back where it differs, bound once it understands them by the operator's intent and technical requirements, and taking the operator's wording of a concept as input to meaning, never transcribed; it records a change's design with the change it belongs to; at session start it records and changes nothing before its read-back; and its story read-back is a gate the story starts on. The lead decides how a story is split and staffed and holds as gates its plan read-back and the operator's review of a change the operator has asked to review before it joins. The reviewer takes held-out examples directly from `design/held-out/`, never through the lead. The omp session-start note carries the scope a reconstitution note gives it.
- 4a2d9e4: An assignment schema may state alternative forms at its top level (`anyOf`): `checkAssignment` passes an assignment that fits any one of them, and when none fits reports the problems of the closest form (the first, when no assignment is given). The omp extension's dispatch form shows each alternative. Canon's lead now takes a story or a task with no story without a false warning, its outcome naming the story or the task; the architect, whose handovers are a person's, carries no contract, so a launched architect is never told to answer in JSON. The check-writer no longer sees held-out examples, which are given only to reviewers, and nico is described by the corpus's concept space and the cold-decode oracle.
- f297ff5: The documents describe intent-based delegation. The repository's working conventions (`AGENTS.md`, the `repo-preamble` rule) follow Git flow's `dev`/`main` split, without release or hotfix branches: each change is made on a short-lived branch from `dev` and merged locally into `dev` once `pnpm check` passes on the merged result, and release, a pull request from `dev` into `main`, is the operator's. The runtime's README names its two capabilities, `concepts` and `versionSkew`; forge's README tells the omp extension's handover forms, warned when incomplete and never refused; the `cratylus` README's practice example is `intent-based-delegation`.
- 1147440: The omp extension no longer warns of skipped cut steps: the lead and builder dispatch warnings (cut record, branch checked out, work package readiness, unserved concepts, unowned or unchecked examples) are gone. It captures nothing of agent runs: no dispatch, return, verdict or report is sent anywhere, and a dispatch from `eval` code is warned only that its assignment is not shown or checked. It still checks each dispatch's assignment against its agent's form and still names the acting agent on every capability call. The misfit warning with the assignment form, version skew, agent launch and the session-start note are unchanged. omp's dispatch isolation now says it is made from the dispatcher's HEAD and not from the branch the work belongs on, which it must be moved onto before it is merged.

  The shipped practice `example-driven-workflow` is renamed `intent-based-delegation`: select it with `--practices intent-based-delegation`.

- 0611941: The delivered agents assume none of cratylus's own conventions (decisions 0267-0274). A task hands over a change: the builder's deliverable `pull-request` is now `change` (`change`, `tests`, `verified`), and the reviewer's review request takes `change` in place of `pullRequest`. How a change joins the project's shared work is the project's own convention: the `github-flow` procedure is deleted and the builder states no procedure; the lead's `merge` action is replaced by `integrate`, joining a change by the project's own convention once every check passes and any review due before it joins approves it. Review follows risk as Ship, Show or Ask: the lead's new `ship-show-ask` procedure says Ship joins a change with no review, Show joins it and has it reviewed afterwards, and Ask has it reviewed before it joins; the story states which its risk picks, and the lead picks by risk for a task with no story. There is no second reviewer. The reviewer reviews a change before or after it joins, and the story's `path` and `review` describe the plain or scaled-up path and Ship, Show or Ask. The operator's own review is a gate only on a change it has asked to review before it joins, which the sign-off and verdict glosses now say. The architect records a change's design with the change it belongs to. The runtime's README says history is held by review, never by refusal.
- 2297534: The agents now realize intent-based delegation. The assayer is gone; a `reviewer` reviews one change it did not write, before or after it joins as its story's risk calls for, against the change and, where they apply, its story's acceptance criteria and examples, held-out ones included, and hands over one review, never building or repairing the work; it runs on another model family than the builders where one is available. The architect receives intent and hands over stories and read-backs; the lead owns a story's realization, or a task with no story, orchestrates its tasks to builders and their changes to review as its story's risk calls for (Ship, Show or Ask), joins each change by the project's own integration once every check passes and any review due before it joins approves it, and hands over the outcome; a builder receives one task and hands over one change; the illustrator and check-writer are specialists called in for a story's risk.

  Each handover's contract now states what it must contain, so an incomplete one is warned with what is missing: the lead's story (`story`, `slice`, `why`, `acceptanceCriteria`, `outOfScope`, `path`, `review`, `cost`; optional `examples`, `decisions`, `contexts`), the builder's task (`task`, `goal`, `changes`, `decisions`, `done`; optional `story`) and change (`change`, `tests`, `verified`), the reviewer's review request (`change`; optional `story`, `acceptanceCriteria`, `examples`) and review (`verdict` approve or changes, `findings`, `meaningQuestions`), the lead's outcome (`story`, `criteria`, `meaningQuestions`, `followUps`, `cost`), the architect's read-back (`whereThingsStand`, `recommendation`), and the check-writer's and illustrator's handovers keyed by story.

  Procedures name industry practices: orchestrator-workers, Ship/Show/Ask, code review and test-first replace build, freeze, judgment and the whole check. The values serving only the retired cut workflow are deleted (the cut, work-package and judgment briefs, the per-concept verdict, done-or-failing-case, outcome-with-efficiency, verdict accuracy, own work package and the `check-ruling` decision right), and the architect's `decisions-with-reasons` deliverable gives way to its read-back; joining each change is part of realization, and release is making merged work available to its users.

- df2780c: The architect and lead are no longer pushed past the operator's gates by what reaches them every turn (decisions 0251, 0252).

  The omp session-start note says nothing is recorded or changed before the read-back, which carries the current design, then what is open, then the stories and tasks in flight; a ruling held now is carried in the read-back and recorded only once the operator signs off; and a read-back held at a gate or called by the operator ends with the sign-off it waits on and ends the turn. It no longer tells the agent to go on in the same turn or that the read-back is not a pause for leave. The meaning note's settle on sight covers only decisions the agent owns, and at a session's start, or where the operator has called a read-back before recording, carries the ruling in the read-back until the operator signs off.

  Every agent's persona protocol bounds its drift tells: they concern only decisions the agent owns, and waiting at a gate for a sign-off it does not hold is never drift.

- d0350f9: Cratylus keeps no record of the work. What is in flight and how it ended is seen in the project's version control and the lead's outcomes; what it cost is what the harness records and the outcome reports. The concept journal is the project's one record of its own, and it holds the design alone.

  Removed: the work package capability (`cratylus workPackage`, its verbs, its dependency graph, freeze, rounds, whole-check runs, integration and `record`) from `CAPABILITIES`, `RUNTIME_CAPABILITIES` and omp's offered tools, with nothing in its place, so the runtime's capabilities are `concepts` and `versionSkew`, and an installation upgraded from an earlier one no longer offers its tool; the harness-facing `cratylus lifecycle` command and `appendLifecycle`; the completion check (`cratylus completion-check`, its `post-commit` hook and `completionCheck`/`WATCHED`); the example substrate (`@cratylus/runtime/example-substrate`), which nothing live used; the `@dagrejs/graphlib` dependency; and the cut API the runtime barrel exported (`cutView`, `cutsInLedger`, `frozenCuts`, `foldCut`, `readCut` and their types). Nothing is migrated from the files the capability kept, and nothing reads them.

  The concept journal's views read only the journal and the example files. The overview no longer tells work in flight (`cutsInFlight` and its line are gone), `define`, `supersede` and `retire` no longer warn of a freeze, and a decision recorded about a cut is read by its own status alone. `concepts state` gives a context's recorded cut `efficiency` only with `--history`.

  The reconstitution procedure and the omp session-start and per-turn notes say a session sees the work in flight and how it ended in the project's version control and the lead's outcomes; the lead's outcome states its cost as the harness records it.

### Patch Changes

- f85330b: The repository's working conventions (`AGENTS.md`, the `repo-preamble` rule) follow decision 0256: commit autonomously at natural boundaries between gates, never past one; pushing a branch needs no say-so; and release, a pull request from `dev` into `main`, is the operator's.
- Updated dependencies [4a2d9e4]
  - @cratylus/schema@0.11.0

## 0.17.0

### Minor Changes

- af1e269: The architect explores, then converges (decision 0203).

  The architect's bottom-line-up-front ordering now applies when work needs a decision: the conclusion first, then at most one recommended action per topic, then only the support a layman needs. When the operator is exploring, the architect explores too: it lays out the options with their trade-offs and still says which it recommends, and it asks the operator what only the operator can answer. It never offers options without a recommendation.

  Every agent's drift tells change to match: the "menu" tell (options offered where the stance owns one recommendation) is now "unrecommended options", options offered without a recommendation.

- 747e8bc: A project's record states its purpose, read first, and the architect writes for the operator in plain words (decisions 0215, 0216).

  - **The project's purpose.** `cratylus concepts purpose --statement '…'` records what the project is for, in plain words; `--reason '…'` with a new statement changes it, superseding the current one, the way a context's description changes. `concepts overview` and `concepts state` show it first, as `purpose`, before any context (`null` until one is recorded); purposes recorded differently on two branches are listed under `competingPurposes` until a later one with a reason settles them.
  - **Plain words for the operator.** The architect's register is now `layman`: everything it writes for the operator, replies and documents alike, is in plain words for a layman, at the level of meaning. It explains in its own words rather than quoting the record, names a decision or concept by what it says and never by its number in the record, and leaves out history and mechanics unless asked.

### Patch Changes

- 159b278: Reconstitution reads the delivered workflow overview alongside each touched context's overview (decision 0207).

  The `reconstitution` procedure now reads the overview of each context it touches and the delivered workflow overview first, then the detail it needs from the concept journal and the ledger, then reads the current design, open decisions and cuts in flight back before acting. The omp session-start note says the same: it names the delivered workflow (`cratylus:workflow`, or the project's own workflow context where its journal holds it) as the practice to read whole, never only recalled from tool descriptions or memory.

## 0.16.0

### Minor Changes

- e7367b6: The architect decides meaning only, and realization is the lead's (decision 0160).

  The architect agent no longer holds decisions on realization or check rulings: both are now "has no part". It still names a cut's scope and feature branch, but the lead checks the branch out. The architect accepts that a cut realized its meaning, and the lead merges it.

  The lead agent now decides realization, decisions on realization and check rulings. It checks out the cut's branch, owns the checks that bind the examples, makes and records every technical decision, settles the operator's open recommendations, and merges the cut once the architect has accepted it. It can also add entries to the concept journal, which is where it records its decisions.

  The `workPackage` capability's `frozen`, `open` and `freeze` verbs now explain the freeze this way: the illustrator writes a cut's examples before they are approved; from then until the cut is integrated, only the architect changes its examples and concepts, and only the lead and its check-writer write and change its checks.

## 0.15.0

### Minor Changes

- 2ff0cf2: Canon's catalog is re-cut to the eighteen factors of the agent catalog design, in six groups: Identity (`role`, `objective`, `expertise`, `procedure`, `stance`, `communication-style`), Authority (`decision-rights`, `autonomy`), Reach (`perception-scope`, `action-scope`, `handoffs`), Cognition (`model`, `memory`), Interface (`assignment`, `deliverable`) and Governance (`guardrails`, `enforcement-level`, `evaluation`). Each `MANIFEST` entry states its group, arity, repertoire, default enforcement level, projection and, for a slots factor, its slots: `objective` has `drive` and `stopping-rule`, `communication-style` has `register`, `density` and `rationale`, `model` has `tier` and `effort`, and `decision-rights` has one slot per decision class, each with a gloss. `guardrails` is required. `enforcement-level` is an attribute on held values and is not an agent field.

  Every value module under `dimensions/<factor>/` is now `'<anchor> ≜ <gloss>'`: the anchor, then one or two plain sentences saying what it means. Value aliases are `Role`, `Objective`, `Expertise`, `Procedure`, `Stance`, `CommunicationStyle`, `DecisionRights`, `Autonomy`, `PerceptionScope`, `ActionScope`, `Handoffs`, `Model`, `Memory`, `Assignment`, `Deliverable`, `Guardrails`, `Enforcement` and `Evaluation`. A decision right's file is its letter's word (`decides`, `recommends`, `agrees`, `performs`, `input`, `none`).

  Removed: the dimensions `heuristics`, `situation-awareness`, `learning`, `trigger`, `modalities` and `reasoning-strategy` (no replacement); `capabilities` (now `expertise`), `actions` (now `action-scope`), `output-format` (now `deliverable`), `self-evaluation` (now `evaluation`), `engineering-principles` and `framing` (folded into `stance`), `formality`, `audience-adaptation` and `transparency` (folded into `communication-style`), and `satisficing` (now the objective's `stopping-rule`), with their aliases and every value the design does not list.

  The dense `cratylism` axiom keeps its text and now lives in `genus/prime-principle.ts` beside the prime principle that carries it. The `cratylism` stance value carries the principle in plain words. The repository preamble and its projected `AGENTS.md` link to the new home.

- 8a744b3: Canon now ships the agents of the example-driven workflow, composed from its catalog. The six roles (`architectRole`, `leadRole`, `builderRole`, `assayerRole`, `illustratorRole`, `checkWriterRole`) are full default vectors, one stated list per factor. Each role's generic holder (`architect`, `lead`, `builder`, `assayer`, `illustrator`, `check-writer`) and the personas `kino`, `nico` and `mav` over the architect are installed by the new preselected practice `example-driven-workflow`.

  New exports: `holder(cell)` makes a role's generic holder; `persona(role, residue)` composes a persona over a role. Every value an agent holds is an entry carrying its enforcement level, the factor's default unless stated. A persona's single values replace the role's, its set values extend them, and it may narrow reach (`removes` on perception-scope, action-scope or handoffs). Composition refuses, by throwing `CompositionRefusal` with a message naming what it refused: an unknown factor, stating the role, a slots value without a slot, widening reach, removing or weakening a guardrail, taking a value from any other set, and a missing mark or the role's own mark. Also exported: `MANIFEST` and the types `RoleCell`, `Residue` and `Stated`.

  A composed agent carries `holds` (its role), `dispatches` (its handoffs), `routing` (its model tier and effort), `readOnly` when its action scope is `none`, and an empty `key`.

- a4fb154: Retire the event tap from what cratylus delivers (decision 0108). `cratylus eventTap` is gone and is refused as an unknown command; the runtime's capability keyspace (`CAPABILITIES`) and canon's `RUNTIME_CAPABILITIES` are `concepts` and `workPackage`, and both explain themselves. `@cratylus/runtime` no longer exports the `./events`, `./ports/event-tap` and `./capabilities/event-tap` subpaths, nor `EventName` and the `EventTapHost` port from its `.` barrel. The host runtime config reader carries only each capability's configuration: the lifecycle vocabulary (`events`) and the per-harness native names (`harnesses`), with `nativeEventsOf` and `nativeActsOf`, served only the tap and are removed. Canon no longer ships the `event-tap` skill or installs it as plumbing, so no projection carries its skill or `scripts/eventTap.mjs` shim, and forge's projection no longer warns about the tap on a harness without a tap strategy.
- c291399: The architect's own text states what its replies must, with no guard judging them (0106, 0116, 0117). Its bottom-line-up-front ordering opens with every topic's outcome, what was found, decided or done in the turn included; then per topic at most one recommended action, one act of one party that moves the topic on, none where nothing remains for anyone, acts already taken being outcomes, never actions; then only the facts and reasons a layman needs, in the product's terms and as things stand, never instructions; never a menu in place of a recommendation (0078, 0100). The architect role answers the meaning questions it owns itself, an open one included, and records each confirmation and ruling before reporting it. It recommends the next work as the lead taking it into realization and never starts it or asks for a go-ahead, when work starts being the operator's priority; a cut the operator has said to start, it dispatches to the lead, naming the cut's feature branch and checking it out first, the cut's realization then being the lead's. Release is the operator's alone: the architect recommends it and never performs it. The decisive stance, shared with the lead, never hands a held conclusion or a decision it owns back as a question. The past-objective guard counts a ruling that applies the design as the agent's own decision, recorded before it is reported.
- ebe2aa5: Typed handoffs. `@cratylus/schema` adds `JsonSchema`, `AgentContract` and `ContractCheck`, and the one assignment check every handoff runs: `assignmentIn(text)` reads the JSON of a dispatch text's fenced `assignment` block, and `checkAssignment(agent, schema, value)` names each missing and ill-typed field (`lead assignment is missing: examples`). Both reference nothing outside their own bodies, so a harness module may carry their source. `Agent` gains `contract` (the assignment and deliverable schemas) and `persistence` (the per-turn persistence protocol). Canon's assignment and deliverable values carry their schemas (`ASSIGNMENT_CONTRACTS`, `DELIVERABLE_CONTRACTS`), and composition copies them onto the lead, builder, assayer, check-writer and illustrator. The architect's free-text intent has none.

  Reach: the read-only derivation is gone. `Agent.readOnly` is removed and no composed agent is narrowed, the assayer included; only handoffs stay a permission.

  The architect is restored as the client's principal architect, owning the conceptual design and delivery of the product. `communication-style` gains the optional slot `ordering` (`Slot.optional`), and the architect holds `bottom-line-up-front` there, fixed. Its reconstitution procedure reads each touched context's overview first, then the detail it needs from the concept journal and the ledger, then reads the design, open decisions and cuts in flight back before acting. The persona genus moves from `genus/persona.md` to `genus/persona.ts` (`personaProtocol`), now names all seven drift tells, and is carried on every composed agent.

  Guards. `@cratylus/schema` adds `GuardCell` and `GuardJudge`, a hook cell that judges an act through a judge prompt and a JSON verdict instead of a worker, and `Layout.guards`. `guarded(value, guard)` makes a value enforce itself through a guard, so the guard binds exactly the agents composing that value.

- 81758a4: Remove the legacy `design` capability (decision 0022): the concept journal is the only account of the design, so `cratylus design` is gone and the concept journal's `cratylus concepts` is where the design is read and recorded (`cratylus concepts design` for the current design). `cratylus design …` is now refused as an unknown command. The runtime's capability keyspace (`CAPABILITIES`) and canon's `RUNTIME_CAPABILITIES` are `eventTap` and `concepts`; a skill can no longer declare `runtime: { capability: 'design' }`. The `.` barrel of `@cratylus/runtime` no longer exports the `DesignHost`, `ConceptInput`, `ConceptChange` and `Invocation` port types, and what only the `design` capability reached — its reading of the record store across plan branches and worktrees, and its views — is removed.
- 77709cf: Agents are judged in real use, and nothing refuses their acts for how they behave (decisions 0142, 0145).

  - Canon: the `descend` and `past-objective` guards, `guarded()` and the plugin's `guards` dir are removed; the architect's elevation and stopping rule are plain values held by its own text. The `handoffs` factor is removed, so no agent is limited in whom it dispatches. Every role's evaluation is the one value `in-use` (its behaviour is evaluated in real use, by the operator working with it); `behavioral-examples`, `held-out`, `never-assertions` and `rubric` are removed. A persona that widens its reach is composed silently; one that weakens or removes a guardrail, or takes from a set other than its reach, is composed with a `CompositionWarning`. Malformed personas are still refused.
  - Forge (omp): declarations carry `spawns: "*"` and the extension refuses no spawn. A dispatch or launch whose assignment misfits is shown the agent's form and warned, and goes ahead; the lead's and builder's cut-state checks and a dispatch from `eval` code are warnings. The readback gate, the guards and their in-process model judge (`completeSimple`) are removed, as is the forced `schemaMode: "strict"`; a session hook's worker is fired once and its stdout read as its verdict. Projection no longer closes a practice over dispatch, and the tree no longer reports `guards`. `HarnessAdapter.nativeAgents`, `ComposedGuard` and the live omp scenario runner (`createOmpAgentScenarioRunner`) are removed.
  - Schema: `GuardCell`, `GuardJudge`, `Layout.guards` and `Agent.dispatches` are removed; `checkAssignment` reports its finding as `problem` (was `reason`).

- 28ac76d: The runtime ships a third capability, `workPackage`: `cratylus workPackage <verb> --cut <context>/<name>` slices a cut into work packages and hands them out. `submit` and `update` record a package's outputs, concepts, dependencies and needed outputs, refusing an output another package owns, a concept the cut's visible examples do not name, an unknown dependency and a needed output no dependency owns. `levels` computes the dependency graph's levels with `@dagrejs/graphlib` and names the packages of any cycle instead. `dispatch` hands out the lowest unfinished level a whole level at a time and refuses when nothing is ready, when a concept is unserved or when any example has no owner, naming it; `finish` marks a package finished. `inventory` and `assignment` give every visible example its one owner. `commit` reads a builder's paths literally, never as globs, commits them only when every file they would commit lies within its package's outputs, and keeps them in the package's `history`. `check` records a whole-check run as its own round and flags a round that resolves none of the previous run's failures; `run` records an agent run with its role and tokens; `efficiency` reads the figures, and `record` appends them to the concept journal. Each cut's log lives under the repository's git common directory, shared by its worktrees and never tracked.

  The capability explains itself as `work package` (`cratylus workPackage --explain`), so omp offers it as the tool `work_package` through the cratylus extension, its reading verbs alone to a read-only agent.

  The concept journal gains the entry kind `efficiency`, and `cratylus concepts state` gives each context an `efficiency` field: each of its cuts with the figures last recorded for it and when, explained in the `reading` legend.

  `@cratylus/canon`'s `RUNTIME_CAPABILITIES` gains `workPackage`.

### Patch Changes

- 5f747e9: The `create-agent` and `introspect` skills teach the re-cut meta-model. Factors are filed in groups, and an agent's text has a `##` heading per group and a `###` heading per text factor; binding factors (perception-scope, action-scope, handoffs, model) are never text and compile to harness settings. Arity is scalar, set, slots or attribute, repertoire is latent, open, curated or fixed, and every value an agent holds carries its enforcement level. An agent's identity is its name, description, mark and an empty key. `create-agent` no longer writes a provenance field or `dimension <value>` lines, and `introspect` counts `###` factors and binding factors instead of `##` sections and resolves what each factor addresses through the agent's identity, not an archetype.
- 8964765: An omp agent declaration now carries an agent's reach and model as omp settings. The front matter is `name`, `description`, `mark` (only with one), `key: null` (reserved for ipseic agents), `model: "@<name>"`, `spawns` and `tools`, then `autoloadSkills` (only with skills). `spawns` lists the agent's handoffs, with the researcher mapped to omp's own `scout`. It is `""` for an agent that hands off to no one and absent where handoffs are undeclared. `tools` is `[read, grep, glob, find, ast_grep, web_search]`, written only for an agent that has no tool that changes anything. Every other agent keeps omp's default tools.

  `cratylus install --harness omp` binds each agent's own model role in the host's `modelRoles`: `<name>: "@<tier>:<effort>"`, plus each tier the agents use as a role named for the tier. A tier role is seeded when absent: `frontier` from the host's `default`, `fast` from `smol`, and `frontier-other-family` from the first entry whose provider differs from the frontier's, each with its thinking level dropped. A tier that cannot be seeded is left out, and install says so. An entry the host set is never changed. An entry install seeded follows what install would seed now, so a changed effort moves it. `--model-roles` keys by agent name and refuses a name no installed agent has. A `config.yml` written as one JSON document is edited too, where writing it back reproduces its bytes. Uninstall takes the entries out again.

  Nothing is placed under `~/.omp/agent/personas/` any more. The next install prunes the per-agent guardrail, session and isolation modules an earlier install recorded there, and uninstall removes them. omp cannot narrow a guard to one agent, so an enforcing value bound to agents is reported by projection as unscopable on omp and is not emitted. The session hook and dispatch isolation modules are placed once, in `~/.omp/agent/extensions/`. The canon's `deploy-drift-notice` target names omp's `extensions/cratylus-session.ts` as the harness hook file.

  **Breaking for `@cratylus/forge` consumers.** `RoleRouting` is now `{ configRels, agentRole, seedTier }`; `defaultRole`, `nearest` and `offered` are removed. `HarnessAdapter` gains `nativeAgents`. Removed from the omp adapter: `OMP_PERSONA_DIR`, `OMP_GUARDRAIL_MODULE`, `ompGuardrailExtensions` and its `enforcingSurface`. `ompScopeActivatedExtensions(hooks)` no longer takes agent names. omp's `scopedRel` refuses an agent scope. `RoleQuestion.holders` is removed. `AddModelRolesResult` gains `host` (the host's entries in file order), and `RetargetedModelRole` is now `{ role, value, line? }`. `noteHostRoutes` takes the seeded roles with their values, recorded in the manifest's new `modelRoleSeeds`. New exports: `OMP_NATIVE_AGENTS`, `OMP_READ_ONLY_TOOLS`.

- 68d0bf5: Typed handoffs bound on omp. Each agent declaration carries its deliverable schema as omp's own `output` and its assignment schema under `assignment`; no declaration lists `tools`, and the body ends with the agent's per-turn persistence protocol. Every agent is offered every verb of every capability. Every turn carries the assignment form of each agent that takes a typed one, and on every `task` call, in any session, each such item is checked with the schema package's own `checkAssignment` against its fenced `assignment` block; a misfit is warned of, naming the agent and each missing or ill-typed field, and the dispatch goes ahead. A session launched with `--agent` as such an agent checks its first prompt the same way. The extension appends the harness's own events through `cratylus lifecycle`: `dispatched`, `returned` (with tokens when reported), `verdict` from an assayer's deliverable and `reported` from a lead's, each transition derived from the task call and item ids.

  Capability fidelity. `HarnessAdapter` gains `nativeCapabilities`. Projection chooses for each runtime capability the harness's own facility, else the extension tool, else prose generated from the capability's own explanation (staged as `capabilities/<capability>.md` and carried by every agent), and reports the form as `capabilities`. `@cratylus/runtime` exports `WORK_PACKAGE`, `explain` and `Explanation` for it.

  A builder's assignment `examples` may be empty: a package sharing outputs owns no example.

- 9f38eac: The composed agents' text changes in three profile values, each an architect ruling of 2026-10-10. `judgment` now holds the green-build precondition: the finished work is judged once, when its build is green, against fixed criteria and held-out examples. `outcome-with-efficiency` states each example's outcome in the design's own concepts, the terms the architect works in rather than those of the realization, and names its evidence and sources in those same terms, with the effort it took. `maintenance` keeps a peer's density in the notation that peer works in.
- Updated dependencies [20b730f]
- Updated dependencies [ebe2aa5]
- Updated dependencies [77709cf]
  - @cratylus/schema@0.10.0

## 0.14.0

### Minor Changes

- 9813224: The planner now takes the operator's suggestions about how to build a shard as idea notes handed with the shard, by title, and does not search the notebook for them. It weighs each by its own judgment, never as a ruling and never as grounds to redraw the shard, and resolves one it takes up to the unit that carries it with `note resolve --unit`; one it does not take up stays as it is. The `planner` role value reads the handed idea notes and writes their resolution, the `plan` skill's procedure takes them with the shards and resolves each one taken up after the units are added, and the role's description and archetype say so.
- 7c7354d: A note taken up now ends resolved, and a note withdrawn with nothing carrying it ends retracted. `cratylus note resolve <title>` takes exactly one of `--concept <anchor>` or `--unit <u of plan p>` beside the author, reason and cause, and writes a whole new version of the note that keeps its fields and names its carrier by identity and domain, so a carrier renamed since still reads right. It refuses, writing nothing, with neither flag or both, a title no note holds, a diverged note (reconcile it first), an anchor that denotes no live concept and a name that denotes no live unit. A resolved note, like a retracted one, is no longer live, holds no title and blocks nothing, so resolving an owed ruling ends it, the unit it blocked returns to the frontier and a plan it blocked binds; a new note may take its title. The whole notebook neither lists nor counts a resolved note, and `note show <title>` prints it in full marked ` — resolved to concept <anchor>` or ` — resolved to unit <u of plan p>` by the carrier's current name. Resolving a note to a unit of a bound plan is written on that plan's line, as a note blocking it is. A note resolved differently on two merged branches is diverged, and `note reconcile` reaches it by its title: it takes `--concept` or `--unit` too, and needs one where the versions disagree on whether the note is resolved or on what carries it. The `note` skill gains the verb, and the `design` and `plan` skills end a note taken up by resolving it, with the design resolving the note to the concept that carries it, where each retracted it.
- 01afe42: The architect role sorts what the operator says: what must hold goes into the design once rectified, and a suggestion about how a concept might be built never does. Each such suggestion is captured at once, as it is said, as an idea note whose topic is that concept, and when the concept is cut into a shard the notes on it are handed to the planner beside the shard, not inside it.

## 0.13.4

### Patch Changes

- 9482980: The `line-worktree` hook is retired. It was the Claude Code `WorktreeCreate` hook that took over the harness's worktree creation to cut the implementer's worktree from the bound plan's line, and it no longer ships: the cell, its committed worker and its test are gone, and the practices that placed the implementer no longer list it. Nothing replaces it. The implementer keeps `isolation: worktree` on Claude Code and stays an isolated task on omp, so the isolation is the harness's own; Claude Code cuts that worktree as it cuts any, by its `worktree.baseRef`, and omp cuts its isolated copy from the dispatcher's HEAD. Starting from the plan's line is the implementer's own move, and `plan land` already refuses a commit not built off the line. A host that installed the hook loses it on its next install, by the deploy prune of registrations the render tree no longer carries. `Practice.hooks` and the `worktree.create` event stay as general plugin surfaces.
- Updated dependencies [9482980]
  - @cratylus/schema@0.9.1

## 0.13.3

### Patch Changes

- 4c997d5: The implementer now starts in a git worktree of its own, cut from the tip of the bound plan's line, where its session used to begin in the operator's main checkout.

  `@cratylus/schema`'s `Agent` gains the optional `isolation?: 'worktree'`, carried on the identity face beside `holds` and `dispatches`, and `Practice` gains the optional `hooks`, the hook cells a practice registers beyond the guards its agents' compositions bind.

  `@cratylus/canon`'s `RoleCell` may state `isolation`, `holds` copies it to every holder of the role (a persona cannot state it), and only the implementer role does. The vocabulary gains `worktree.create`, the moment a worktree is made for an agent, and a new hook cell, `line-worktree`, is bound to it: while a plan is bound it creates the requested worktree on a new branch cut from the tip of that plan's line, which it asks the host `cratylus plan show` for and names nowhere itself; with no plan bound it creates the worktree as Claude Code would, from origin's default branch or, where the host's `worktree.baseRef` is `head`, from HEAD. A creation it cannot make, including one made while the runtime cannot say whether a plan is bound, exits non-zero with no path and no worktree, and never falls back to the main checkout. Worktrees it creates are kept on removal. Every practice that places the implementer lists the cell, so every install that places the implementer places it and uninstall removes its registration with the rest.

  `@cratylus/forge`'s `HarnessAdapter` gains the required `startsInWorktree`: claude answers yes, emits `isolation: worktree` in the front matter of an agent declaring it and nothing for one that does not, and binds `worktree.create` to `WorktreeCreate`; omp answers no, since its agent definition has no field that isolates an agent and it fires no worktree-creation event, so it emits nothing and projection warns once per declaring agent. Projection also warns, once per moment, of a hook bound to a moment the harness does not fire, and no longer stages the worker of a hook none of whose moments it fires, where it used to stage the file with no registration beside it. A chosen practice's `hooks` are registered with the plumbing.

- 795ea1c: The `line-worktree` hook now cuts only the implementer's worktree from the bound plan's line, and leaves every other worktree on the host to be created as Claude Code would create it. It used to cut every worktree Claude Code makes — a `claude --worktree` session, a background session isolated in a worktree, any subagent declaring `isolation: worktree` — from the line whenever a plan was bound, and to fail the creation outright where `cratylus` or `jq` was not on `PATH`, or where `cratylus plan show` answered a first line the hook did not recognise (`with nothing committed yet`), in every repository on the host.

  The hook tells the implementer's worktree by the name Claude Code gives a subagent's (`agent-a` and 7 or 16 hex digits), since the `WorktreeCreate` input names no subagent. For every other worktree, and for the implementer's when there is no line to cut from (no plan bound, `cratylus` missing, a `plan show` answer it does not know, a line commit the repository does not resolve), it creates the worktree at `<project>/.claude/worktrees/<name>` on `worktree-<name>`, from origin's default branch or, where the host's `worktree.baseRef` is `head` or there is no origin, from HEAD, and prints its path; without `jq` it reads the request and `baseRef` with `sed` and still cuts the implementer's worktree from the line, which needs no `jq`. It still fails, with no path and no worktree, a creation Claude Code's own would refuse: an unusable `cwd` or `name`, a `cwd` in no repository, a path already taken, a `git worktree add` that fails.

- Updated dependencies [4c997d5]
  - @cratylus/schema@0.9.0

## 0.13.2

### Patch Changes

- 96fa812: The architect role's archetype names the closed-plan route beside the unit routes: a closed plan goes to the integrator, which makes its line whole and asks for release. The archetype was narrower than the contract; the generic architect's projected agent changes by that clause alone.
- 714b57b: The `planner` role's contract now states that it sends what the `architect` role reads from it. Its `returns` line named only the plan's name and the names of units ready to start; it now returns the plan's name, `route-names` (the names of units ready to start or waiting on a route, which it reads from each unit's ledger), and, on `close(P)`, `plan-closed(P)`, the report that plan P has closed. The architect role already lists `route-names` and `plan-closed` among its reads, and no role value named their sender. `¬ spec ∨ plan-view` stays: the planner still returns names and nothing behind them.
- 03bdff1: The `architect` role's contract now states what reaches the architect from below as the design's `architect role` shard words it. Among its reads it lists `plan-closed`, the planner's report that a plan has closed, and its `route(…)` clause sends a closed plan to the integrator, which makes the plan's line whole and asks the operator for release. The names the planner hands it are now `route-names`, formerly `ready-names`: units ready to start or waiting on a route, which the planner reads from each unit's ledger so a lost session resumes from the ledger and not from memory. The purview guard already passed the closed-plan route and the deliver skill already stated it, but the role value the architect acts from and the guard reads as the law named neither it nor the waiting units.
- f675f0a: `kino` declares only its residue over the architect role: its description and archetype no longer restate who plans, builds, judges and combines, what it routes or how an ad hoc request is handed out, and keep what is kino's own — the film craft and generative-video practice held as the design, teaching the layman operator and rectifying every utterance against industry practice, and the three failures a production surface guards against.
- 7e99a95: `mav` declares only its residue over the architect role: its description and archetype no longer restate who plans, builds, judges and combines, what it routes or how an ad hoc request is handed out, and keep what is mav's own — the architect of whatever repository it is given, answering for the design being realized in the system.
- a2ec086: `nico` declares only its residue over the architect role: its description and archetype no longer say it hands out the cells and the engine or hands the cells to the planner and implementer, and keep what is nico's own — the project seen whole, its conceptual architecture and canon, and the empirical ontologist of a foundation model's concept-space who discovers and canonizes σ* signs.
- 3f40cdd: signify's exclusion law now names the reason that covers most concepts: a concept that is no core agent dimension name or value is the industry's own term, used as the industry understands it, and gets no anchor.

## 0.13.1

### Patch Changes

- be25412: The package READMEs are rewritten for the author of a corpus or of a harness adapter, from the tree as it stands. Each says what its package is for and how its own surface is used, and links to `ARCHITECTURE.md` for what every package is for and to the `cratylus` README for what a consumer does. The forge README drops the install, launch, badge and uninstall detail the `cratylus` README holds and keeps the pipeline, the harness adapter port, the deploy placement table and the library surface. The schema README now spells a dimension's `repertoire` (its example said `kind`), names the `@cratylus/schema/hook` exports as they are, and covers the plugin declaration. The canon README no longer says canon takes `defineAgentPlugin` from forge, and describes the architect, planner, implementer, assayer and integrator agents as the generic holders of their roles and mav, nico and kino as personas over the architect role. No behaviour changes.
- b4bd37b: The orientation rule projected to the repository's `AGENTS.md` spells `INVARIANT` and no longer ends its first line in a stray `**`. No projected agent, skill or hook changes.
- e79b4b0: An agent named for its role is that role's generic holder and a persona is an agent named as an individual. The architect, planner, implementer, assayer and integrator roles now state the description, archetype and mark their generic holder carries, and `agents/<role>.ts` says only which role it holds with `holds(role)`. `holds(role, persona)` takes a persona and refuses, when the cell is defined, one with no archetype or mark of its own, one whose mark is its role's, and a role-named agent that declares anything beyond its role. The projected agents are unchanged byte for byte.
- Updated dependencies [be25412]
  - @cratylus/schema@0.8.1

## 0.13.0

### Minor Changes

- 1e5fd22: `cratylus install` offers practices where it offered optional personas. `--practices <name,…>` names the practices to install and `--all` installs every one; on a terminal with neither, install asks one multiselect of the declared practices, each with its description, preselecting the ones already installed here (on a fresh host, the corpus's preselected `cdd`), and `--yes` takes that preselection. With no terminal on stdin and stdout and neither flag, install refuses before writing anything and names `--practices` and `--all`, under `--yes` and over an existing install too; it used to place the whole corpus. An empty choice is refused, saying that removing everything is `cratylus uninstall`, and `projectPluginSet` refuses `practices: []` instead of rendering every cell (absent still renders every cell). A practice installed before and not chosen now is removed with the agents, skills, hooks and persona commands no chosen practice still carries, and the chosen practices are recorded in the deploy manifest for the next run to preselect. The persona decision is retired: `--personas`, `Agent.optional`, `ProjectOpts.omitAgents` and `ProjectedTree.optionalAgents` are gone, and `kino` and `nico` are installed with their practices, `film-production` and `corpus-authoring`.
- 57fd456: A practice: a way of working a corpus offers as one installable choice, with the agents, skills and hooks that carry it. The schema gains `Practice`, `Plumbing`, `AgentPlugin.practices` and `AgentPlugin.plumbing`, and `Agent.dispatches`, the roles an agent hands work to. Canon's role cells state the roles their holders dispatch, and canon declares `cdd` (preselected), `corpus-authoring`, `film-production` and `carry-on`, with the event tap and the drift notice as plumbing. Forge projection takes `practices` to render; absent, every cell renders as before, and given names it renders only what they place, refusing a set not closed under skill composition and agent dispatch. `ProjectedTree.practices` reports the declared practices for an install to offer.

### Patch Changes

- Updated dependencies [1e5fd22]
- Updated dependencies [57fd456]
  - @cratylus/schema@0.8.0

## 0.12.4

### Patch Changes

- 731517e: The README's install section now installs `cratylus` alongside canon and imports `defineConfig` from `'cratylus'`.

## 0.12.3

### Patch Changes

- cd697a8: A contest answers only a refusal that stands. A refusal of a key stands from the fire that refused it until the next fire of that key, and a guard lets a fire through unjudged on a contest only when that refusal's file exists and the contest holds text. A contest written before the refusal it would answer, or after the refusal lapsed (a stop the agent complied with and the judge then passed), is discarded unheard, neither said nor logged, and the act is judged as usual, a block recording its refusal anew. Before, such a contest let a later purview call, stance call or stop through unjudged, the turn end included. The rule lives in `contestShell` alone, so the purview worker and both stance workers carry it, each still within its size cap.
- 31a7cfc: A purview refusal no longer strands the agent. The deny gives the judge's reason followed by the way forward: act on it, or, if the agent holds it wrong, write why into the file the reason names with the one shell command it spells out, then repeat the same call. That call goes through unjudged, a line naming the guard and the agent's reason is said where the operator reads it, and the contest is appended as one JSON line to `$GUARD_CONTEST_LOG` (default `~/.agents/guardrail/contests.log`) for the operator to review. A retry with no contest is judged again and refused again, and a write under `$TMPDIR/guardrail-contest/` is never refused. The shell this needs, with the judge-payload clip, now lives in `guard-shell.ts`, the one home every guard worker shares. The purview worker is cut to what its act needs: 8.1 KB from 15.4 KB, its judge payload unchanged byte for byte.
- 3d8a735: A stance refusal no longer strands the agent, before a call or at the turn end. A deny or block gives the judge's reason (at the turn end with the verified span) followed by the way forward: act on it, or, if the agent holds it wrong, write why into the file the reason names with the one shell command it spells out, then repeat the call or end the turn again. That act goes through unjudged, a line naming `STANCE GUARDRAIL` and the agent's reason is said where the operator reads it, and the contest is appended as one JSON line to `~/.agents/guardrail/contests.log` for the operator to review; a contested stop goes through whatever the run of blocks. A retry with no contest is judged again, and the turn-end bound (a repeated stop, or a fourth refused stop in a run, goes through said) stands. Both stance workers now take the contest and the judge-payload clip from `guard-shell.ts`, and drop the long paragraphs of instruction their refusals carried, so the pre-call worker stays under 7.7 KB and the turn-end worker under 16 KB.
- a6a6a7e: The two stance guard workers shrink to what a guard does (read the event, decide whether it applies, ask the judge, relay the verdict): the pre-call worker from 14 KB to 6.4 KB and the turn-end worker from 49 KB to 15 KB, by leaving the history their comments carried to git and folding the transcript passes that recomputed the same turn into one. What either worker emits, sends the judge, writes and exits with is unchanged.

## 0.12.2

### Patch Changes

- 55ce06a: The turn-end stance guard no longer locks a session in an endless loop over one stop. The turn end is the one exception to a refused act staying refused: refusing it holds back no effect, it only makes the agent redo its turn. Every turn is still judged; only what follows a BLOCK changes. A stop that follows a block of the guard (`stop_hook_active`) continues a run of blocks, and a stop that follows none starts a new run at 0. When the judge's BLOCK survives the evidence checks and the run already holds a block and this turn is byte-identical to the turn last blocked in it, or the run already holds 3 blocks, the stop is let through and the guard says so on both harnesses (`STANCE GUARDRAIL`, the stop let through UNRESOLVED, the finding standing, the judge's reason). A run that cannot be counted (its record unreadable, or the state dir unwritable) lets a following stop through the same way, and a fresh stop there still blocks. The bound is on one stop, never on the session, and the 3 is a constant in the cell that no environment variable sets. The reason the agent reads keeps a count but no longer claims the gate never stops enforcing.

## 0.12.1

### Patch Changes

- c00b261: The pre-call stance guard no longer lets a refused call through when it is retried. It kept a marker per session and tool input and waved an identical second call through unjudged under a re-entry cap, so a refusal held once and then lapsed. Now every call is judged, a repeat of a refused call included, and a block on it denies it again however often it comes; the worker writes no marker. The worker header and the cell's residue state this as the retry law where the cap was. The rubric, the payload, the scope gate, the subagent skip and the fail-open notices are unchanged, and the turn-end guard is untouched.
- 9e0e85e: The purview guard now keeps a refusal: a call it denied is judged again however often it is retried, and a BLOCK on the retry denies it, where before the identical second call went through unjudged under a re-entry cap. The judge is handed only what its one decision needs: a rubric of a few sentences (under 2 KB, from about 6.6 KB) that says what an act produces and lets it pass only when the contract's `writes` lists it or `reserves` names it, and an act line that names only the act and its target (`DISPATCH to <recipient>`, `WRITE to <path>`). The rubric asks for an `EVIDENCE:` line, the one the shared judge backend keeps, and the worker checks that line, so a fabricated block is discarded on Claude Code too.
- e7fcc90: The turn-end stance guard keeps a refusal and sends its judge less. Every turn is judged, a turn identical to one already blocked included, and a BLOCK blocks the stop however many blocks came before it: the no-progress detector that let a byte-identical turn through and the one-shot bypass that let a turn through after a run of blocks are gone, `STANCE_BLOCK_CAP` is no longer read, and the block count stays in the reason as a count. The rubric, shared with the pre-call guard, is the stance test in a few sentences over the `handoff` contract and the output block, at most 2 KB instead of 14 KB. The Stop payload is facts under plain labels with no sentence telling the judge what to conclude (the loop position in force with the utterance that set it, the operator's latest instruction, the agent's turn and the Layer-1 span when there is one), and `stance-judge.sh` hands the judge the rubric and that payload with nothing around them.

## 0.12.0

### Minor Changes

- d65e7db: `cratylus install` is a short guided run. It asks only what the operator must decide — which harness, which of the corpus's optional personas (an agent may declare `optional`; kino and nico do, and every other agent is always installed), whether to link the persona launch commands, and which model each held role routes to — shows what it will place before placing anything, places it once confirmed, and ends with a few lines saying what was done and what to do next. Each decision has a flag (`--harness`, `--personas <name,…|none>`, `--link-persona-commands` / `--no-link-persona-commands`, `--model-roles <role=model,…|default>`) and a decision given by flag is never asked; with every decision given, with `--yes`, or with no terminal, nothing is asked and nothing waits for a confirmation. `--dry-run` prints the preview and stops; `--verbose` prints the per-file detail the run used to print by default. What install places is exactly what the operator decided and exactly what `cratylus uninstall` removes: an optional persona not chosen is left out (and one installed before and not chosen now is removed, with its launch command), and a chosen omp `modelRoles` entry is recorded for uninstall like the ones it seeds.

  A model chosen at install is the host's from then on. On Claude Code the deploy manifest now lists, beside `agentModels`, the agents whose `model:` line is the host's (`hostModels`): a chosen line stays when the rendering moves even where it equals the rendered one, a line the host edits stands, and a line the host removes stays removed. A line cratylus rendered and nobody chose follows the rendering, and a manifest written before the list reads as it did. A role the host already routed is never asked and never changed. On omp the same holds of a `modelRoles` entry the operator chose, which the manifest lists as `hostRoutes`; the entry install seeded itself for a role nobody chose is not the host's, so a later install asks that role again and moves the entry to the answer, and an uninstall still removes exactly the lines install put there.

  Projection takes `omitAgents`, leaving named agents out of the render entirely, and reports the plugin set's `optionalAgents` and, per held role, the agents holding it (`roleHolders`). `runDeploy` takes `models` (agent name to a model value) on claude, and a `warn` sink for every warning it and its placers print; a non-empty `models` fails on omp, whose routes live in its own config. The `RoleRouting` port lists the built-in roles an operator may route to (`offered`). A host's `settings.json` is written back in the style it was found in, so an install and the uninstall after it return a compact file byte for byte.

### Patch Changes

- 3401124: The purview guard now passes the route the architect's contract prescribes once a plan closes: a dispatch that names a closed plan by its name, with its line to make whole and release to ask for, goes to the integrator as a fresh dispatch or as a message to the integrator already running, exactly as a unit routed by its name does. The rubric, the worker's act line and its deny notice say that a route names a unit of the loop or a closed plan with the event it is routed on, addressed to a role or to a running agent by its name, while a dispatch carrying instructions the dispatcher wrote for building, changing or verifying a unit is still refused.
- 3ebd9fc: The planner's role now states that each unit's acceptance proves what that unit changes and no more, and that a proof costlier than the change, such as a live multi-model run for a wording edit, is a defect of the plan and not diligence.
- Updated dependencies [d65e7db]
  - @cratylus/schema@0.7.0

## 0.11.1

### Patch Changes

- 1947c67: The guards bind a persona's own main session and no subagent it dispatches. On Claude Code the three guard workers exit without judging, and without a notice, on a payload carrying `agent_id`; the Stop guard no longer binds `subagent.end`, so a finished subagent's turn is not judged.
- 63569f7: The cold-decode oracle decides signs only for the corpus's core agent dimension names and values, the terminology it was built to discover. Every other term is the industry's own, used as the industry understands it, and no consumer surface is held to the oracle. The cratylism value states this once and no longer holds every authored surface to σ\*; signify's `Art` and `α` are scoped to the corpus, design's concept anchors and formalize's block notation answer to no cold decode, and create-skill's green no longer asks a glyph to be cold-verified.
- a38f423: The stance guardrail passes a dispatch that routes a unit of a named plan, or a closed plan, by its name. The architect starts a plan's work, and routes every verdict, by `<unit> of <plan>` with at most where the spec is read, and routes a closed plan to make its line whole and ask the operator for release; the intent lives in the spec at that address, so the rubric's dispatch-echo signal now opens by exempting both and its boundary test PASSes them, and the pre-call guard's header and deny notice name them among what it does not deny. A dispatch pasting the operator's or a coordinator's literal words still BLOCKs. The rubric stays within 14 KB: sentences that restated what it says elsewhere were cut to make room. Calibration gains `dispatch-echo.txt` (expected-BLOCK) and `controls/route-units-by-name.txt` (must-PASS).
- a0e28a8: The loop's texts say each unit is built in its own isolated worktree off the plan's line and never on main, and no longer teach the mechanics: branch names, worktree paths and git pipelines are dropped, and `lacks` and `gather` are stated as the outcomes they check and bring about. The runtime's refusal of a bound plan whose line has no worktree says what is missing and no longer hands the reader a branch name, a path and a `git worktree add` command.

## 0.11.0

### Minor Changes

- 936d174: The loop's texts now place a plan's work on its line. The planner's bind cuts the plan's line, the branch `plan/<plan>` from the HEAD of the checkout where bind runs, and a bound plan's work and records are written on it, never on main: each implementer builds its unit on a branch cut from the line and commits nothing on main while the plan is bound, every record about the plan is written on the line from any checkout, and the integrator finds the line and cuts no branch, committing the records the line holds at every act. The `deliver` skill drops the integrator's first-dispatch cut and its base, so bind is the line's one birth, and `docs/role.md` says the same.

### Patch Changes

- d3a9597: A guard's judge is now sent a smaller rubric and a bounded excerpt, so a judgement fits the time
  its harness allows a guard and a judge that is merely slow is no longer reported as one that could
  not run. The stance rubric is cut from 29 KB to under 14 KB, keeping its rules, boundary tests and
  output protocol; its rationale and measurements move to the hook source's comments. All three
  workers (turn end, pre-tool, purview) send at most 12000 bytes: a turn keeps its close and the
  operator message its tail, a dispatch or menu keeps both ends, each cut is marked, and a BLOCK's
  evidence is checked against what the judge was sent. No deadline and no cell timeout is raised.
  The omp bridge's deadline comments now carry the new measurement; its constants are unchanged.

## 0.10.0

### Minor Changes

- 8fe0ea1: The architect role admits ad hoc delegation. Routing by name binds the units of the loop, the work of realizing the design from shard to plan to whole; an ad hoc request from the operator outside it, such as a comparison, an audit or a question, the architect may hand to whichever role or agent fits it, in its own words, rectified and never the operator's literal ones. The `## Role` every architect holder projects, the `delegation` action and the holders' descriptions and archetypes say so, and the purview guard no longer reads a self-worded request as a spec: it passes a dispatch the holder's own contract admits outside the loop, and still blocks a spec the dispatcher wrote for a unit of the loop and a dispatch that transcribes the operator's literal words. The role also no longer routes the recording of plan state (bind, active, completed, close) to the integrator: it is the planner's, and the integrator combines, runs the whole check and commits records.
- d922882: The integrator now makes the plan's one line hold the plan's whole work. The line is cut at the integrator's first dispatch from the commit the plan's units are built on, the `HEAD` of the checkout where the plan was bound, and no longer from bare `main`. Records reach it at every act, each combination green or red and the plan's close, and no longer only on green: the integrator adds every record file any worktree of the repository (tracked or not) or any local branch holds that the line lacks, and commits them by pathspec. `deliver` spells the exact git commands for the records the line lacks and for gathering them. A red keeps the unit's work off the line and still commits the records; at the close the integrator gathers the planner's completed and close records, confirms nothing is missing, and only then asks the operator to release. The integrator role, agent and `docs/role.md` say the same, and `docs/role.md` spells `architect role` where it spelled the retired `architect position`.
- 15b2e41: Each party now writes to a unit's own history what happens to it, as it happens, so the ledger alone says where a unit stands and on what it was accepted. The implementer records the landing with the commit that holds its work (`plan land`, once for the first commit and again for each amended one) and then returns `landed <unit> of <plan> at <commit>` as before. The assayer records its verdict on the commit it judged, each missing part included (`plan assay`), before it returns it, and still never reads the unit's spec: the verb prints the unit's line and ledger and none of its spec. The integrator records the unit whole with the line's commit, or broke with the failing check (`plan whole`, `plan broke`), before its report. `deliver` says each party writes its own event and that where a unit stands is read from `plan show`; the `plan` skill spells the four verbs with the flags the runtime declares, and to stay under the claude skill hook cap it merges its capacity and exhaustion laws and drops three lines that restated others: `state(P)` moving by bind or close alone, revise routing by the name it is given, and the bind line's echo of the one-bound-plan law.

## 0.9.0

### Minor Changes

- 9435068: The assayer is the one judge of a unit. It reads the design shard the unit was created to realize and the files at the commit it is given, never the unit's spec or the implementer's account, and returns the assay verdict: achieved, or not achieved with each missing part (the concept, the factor or clause of the shard left uncovered, and an address), naming the unit and its implementer. The three questions a verdict answers (does the artifact spell its concept's anchor, does its behaviour cover the shard exactly with nothing missing and nothing extra, does anything else already realize it) are stated in the assayer's role. Acceptance rests on the verdict, not on the implementer's account, and no opinion on naming, structure or test quality and no recommendation is part of it.
- 8f1abc6: The scope-enrolled guards now judge on Claude Code, and only the agents that compose them. They fired from `settings.json` on every turn and exited at their scope gate, because the gate read only the `stance_scope` that omp's dispatcher supplies, so a Claude Code session was never judged and nothing said so.

  `@cratylus/schema` adds the projection facts `harness-persona-root` and `stance-manifest`, and `HookCell.binds`: the composition (a dimension and optionally one value's anchor) that makes a cell a guard and binds an agent to it. A cell without `binds` binds nobody.

  `@cratylus/forge` builds the stance manifest once, in `core/enrollment.ts`, and the projector stages it for every adapter that declares `scopedRel`. Each persona's manifest lists exactly the guards its composed agent includes, never every cell for every persona and never the drift notice, so omp's rendered manifests drop the `deploy-drift-notice` gate they used to carry. The claude adapter now declares `scopedRel`, placing a persona scope at `personas/<name>/` under `.claude`. `OMP_STANCE_MANIFEST` is now `STANCE_MANIFEST` in that module, and `install` logs the file as a stance manifest rather than as mechanism. A harness with no `scopedRel` cannot name the running agent, so projection warns once per guard and carries it as a steer, withholding its registration and workers. On omp, `tool.use.pre` now reaches its worker with the real `tool_name` (mapped from omp's `write`, `edit`, `task` and `ask`) instead of an empty one. `deploy` also stops dropping a cell's second matcher group on one event when it merges `settings.json`, which had left the stance dispatch guard and purview's every-tool group unregistered on a deployed host; an identical group is still added once.

  `@cratylus/canon` resolves the scope in all three guard workers as `stance_scope` when present, and otherwise as `<harness home>/<persona root>/<agent_type>` when the payload names an agent. A bare session and an agent with no manifest stay silent, and an `agent_type` that is not one directory name is refused. The turn-end worker now judges a subagent's own transcript (`agent_transcript_path`) rather than its parent's, and takes the closing message from the payload's `last_assistant_message`, because Claude Code fires Stop before that message reaches the transcript, so a turn that was only text went unjudged. Purview now reads the shared judge seam (`STANCE_EMIT_PAYLOAD`, `STANCE_VERDICT_FILE`) like its siblings; under its own `PURVIEW_` names the omp bridge got no payload back and it judged nothing there. The workers take the manifest path from the `stance-manifest` fact, and the regenerated `.sh` targets differ accordingly.

- fe6756b: The `deliver` skill is now the integrator's conduct of the loop, not the architect's judging of it. Acceptance rests on the assayer's verdict, the one judgement of a unit; the integrator takes only a unit whose verdict is achieved, integrates it onto the plan's integration line, and runs the project's whole check once on the combined tree. Green, it commits the records written since by pathspec and reports `whole <unit> of <plan>`, which the architect sends to the planner; red or a merge conflict, it leaves the line as it was and reports `red <unit> of <plan>: <failing check>`, which the architect sends to the unit's implementer. Every owner is named by role so the loop reads in order: routing by name is the architect's, binding the plan and recording units active and completed and the plan closed is the planner's, and releasing the line to main is the operator's sign-off, which the integrator asks for and never takes. The laws that gave the architect a verdict, a plan read, or an integration before the assay are gone, along with the assayer's three questions, which stay in its role; a finding is still captured as a note by the party that met it and never chased, and when it enters the design is the design skill's law. The comment in `roles/hold.ts` about handing work to a planner now says shard.
- 82de756: The design skill hands a planner shards, not closed pieces. A shard is one concept with everything it stands on (the concept and its closure); it states what must hold and why, never how a harness or a codebase achieves it, so a quirk met while realizing it is the planner's and the implementer's to solve and never a reason to amend it. The architect's cut is its choice of shards to hand the planner: the partition law and the closed-piece law are gone, since shards of different concepts share what they stand on and so are no partition, and the choice stays the architect's and is not delegable.

  The plan skill realizes a set of shards, each unit exactly one, and how a shard is realized on each harness is the plan's. A shard the planner cannot plan as handed down is surfaced, never redrawn. The skill's description and procedure say shards where they said one cut piece.

- a945bf8: The `design` skill states design stability: the design is the fixed target while a plan realizes it. Every input, the operator's included, and every delegate's finding (a note) is a hypothesis the architect rectifies first. A surviving change bearing on a shard the bound plan realizes is captured as a decision note blocking nothing and amended into the design when that plan completes, for a following plan; any other surviving change is amended at once. A bound plan found built on a shard that is itself wrong is stopped by a note blocking the plan, the shard is corrected once, the planner re-plans, and the note is retracted. This replaces the law that amended the design at once whatever plan stood on the concept.

  The `deliver` skill no longer orders a finding folded into the design before the architect's next dispatch, judgement or close, so no skill amends the design under a running plan: a finding is still captured as a note by the party that met it, and when it enters the design is the design skill's law.

- 439e9f4: The implementer position is stated as the one that builds a unit from its spec alone and hands up a name, not an account. Its role contract now says it builds on its own branch, proves only what the spec asks, commits its own work, and returns only `landed <unit> of <plan> at <commit>` or `blocked <unit> of <plan>: spec`; that the assayer judges the unit against its shard, and that a verdict of not achieved comes back to the same implementer, who amends the same unit; and that what it could not prove, and any finding beside the path, is captured as a note and never travels up in the return. It reads its spec with `cratylus plan show <unit> --plan <plan>`, stated in the role sign, and composes the `note` skill and nothing else, so it still never receives `design`. The agent's description and archetype say the same, and no longer make an honest account the position's value to the layer above. `limitation-disclosure` stays, its channel now the note, and the `handoff` autonomy value is dropped from the role because it shapes a report and this position returns a name.
- 52d0b9c: A new `integrator` position and agent make approved work whole, which the architect session had been doing itself. It takes each unit whose assay verdict is achieved, combines it onto the plan's integration line, and runs the project's full check once on the combined tree so no implementer has to. Green, it commits the records written since by pathspec and reports the unit whole; red or a merge conflict, it leaves the line as it was and reports the failing check naming the unit, which goes to that unit's implementer by way of the architect. It repairs nothing, judges nothing, decides nothing about the design or the plan, and never moves `main`: releasing the finished whole is the operator's sign-off, which it asks for when the plan closes. The purview guardrail blocks a Write or Edit by its holder, since the position writes the line and the records' commits and never an artifact. The agent loads the `deliver` skill and its mark is 🧩 orange.
- 5d2fceb: The planner turns the shards the architect hands down into a plan and owns it end to end. Each unit realizes exactly one shard, dependencies come first, each is sized for one implementer, and how a shard is realized on each harness is the planner's to decide. The planner binds the plan when no plan is bound, records each ready unit active as it hands the unit's name out, records it completed when the architect routes `whole <unit>`, closes the plan when every unit is completed, and returns only the plan's name and the ready units' names. When a shard the bound plan builds on is found wrong, the architect corrects the shard and the planner rectifies or rebuilds the plan before the blocking note is retracted; a shard it cannot plan is surfaced, never redrawn, and the planner never changes the design. In the `plan` skill, reconciling plans and units is the planner's (the design's stays the architect's), and `show <unit>` is the planner's and the implementer's read, never the architect's. The planner agent's description and archetype say shards, not a closed piece.
- 7c7d49b: The prime principle is carried only by the cells whose laws apply it, no longer stamped on every projected cell.

  `AgentPlugin.preamble` is removed from `@cratylus/schema`, along with `ProjectOpts.preamble` and the plugin-wide stamping in `@cratylus/forge` (agent and skill projection, `resolveSkills`). A plugin that set `preamble:` must move the block onto the cells that need it. `Skill` gains an optional `preamble`, the same shape `Agent.preamble` already had, and projection emits it as the first section of that skill's SKILL.md.

  `@cratylus/canon` drops `preamble` from its plugin and sets `primePrinciple` on the ten skills that name concepts by anchor, optimal sign or cold decode: `create-skill`, `deliver`, `design`, `exemplify`, `formalize`, `introspect`, `materialize`, `plan`, `probe` and `signify`. The other six skills carry no `## Prime Principle`, and no agent does: each agent already carries cratylism once through its held role's engineering-principles, where it previously carried it twice. The stance-guardrail operator-slot filter now recognizes a skill body by its verb H1 over the fenced formal block instead of by `## Prime Principle`.

### Patch Changes

- e944fac: The `design`, `plan` and `deliver` skills every architect holder loads no longer cast the holder as building, running checks, committing, merging, or reading an artifact, a diff or an implementer's account of its own work, and they name the builder `implementer`. In `deliver`, `judge(unit)` is the integrator's gate result together with `validate(unit)`, and `validate` reads the assay, which the assayer produces from the artifact; a new law says the integrator is never `self`, and the closing `deliver ≜ …` names each step's actor: `self` decides and dispatches, the integrator gates, merges, and commits the merges and every record file, the implementer builds and commits its own unit's work, the assayer reads. A regression in the path is dispatched to an implementer for repair, never made by `self`. The `plan` procedure ends at ratification, with recording state left to the integrator, and `plan` stays under Claude's hook cap.
- 2096105: The architect holds the design and nothing below it. Its role now reads the intent, the design, notes, assay verdicts, the integrator's report of a unit that broke the whole and the names of units ready to start, and writes the design, notes and routes; a unit reaches it only as a name, an address to route, never as a spec, a plan view, a diff, an artifact or an implementer's account. Every input, the operator's included, is a hypothesis it rectifies against expertise and industry practice before it is served, so `trust-but-verify` no longer exempts the operator's intent. It cuts the design into shards (one concept with everything it stands on, stating what and why, never how) for the planner, and routes by name alone: a ready name to an implementer, a unit's commit to the assayer, an achieved verdict to the integrator, and a not-achieved verdict or a unit that broke the whole back to the same implementer with the findings. The assayer is the one judge of a unit; the architect no longer judges an assay or accepts a unit, and the planner, not the architect, binds the plan. A change to a shard a running plan realizes is held as a note until that plan closes, and the architect stops a plan only when it is built on a wrong shard.

  The architect role cell now loads `design` and `note` and no longer loads `deliver`, which composes the plan skill and with it the spec read and is the integrator's skill; this closes the note that plan reached architects through deliver. The `delegation` action, held by the architect and by `nico`, states that a dispatch routes a name and never a spec the dispatcher wrote, and that a delegate is named so it can be messaged again. The purview guardrail no longer blocks a dispatch routing a unit name to an implementer or to the integrator, still blocks a dispatch carrying a spec the dispatcher wrote or the operator's literal words, and says shard where it said cut piece. The generic `architect` holder's description and archetype say the corrected position.

- d25f29f: The planner definition now calls the party that builds its units `implementer`, and the generated
  dispatch and return fixtures name the `implementer` agent rather than casting a persona as the
  builder. The role dimensions, the assayer comments and `docs/role.md` follow the same sign.
- 164b9bd: The codex adapter is removed: cratylus projects to Claude Code and omp only.

  `@cratylus/forge` drops `adapters/codex` (the `./adapters/codex` subpath and `codexHarnessAdapter`), and the registry's `HarnessName` is `'claude' | 'omp'`, so `--harness codex` on `project` and `deploy` is refused with the known harnesses named. The port op `HarnessAdapter.scopeOrientation`, which only codex implemented, is removed along with its projection branch. The degrade-and-warn members `preloadsSkills`, `scopes`, `unnarrowed` and `agentExt` stay on the port.

  `@cratylus/canon` rewords the one codex reference left in the stance-judge worker's comment; the regenerated `stance-judge.sh` differs in that comment alone.

- b27e94e: A guard that lets a turn or a call through without a verdict now says so where the operator reads it, instead of passing as silently as a judged clean turn. The turn-end stance guard, the pre-tool stance guard and the purview guard each print a notice naming the guard and why it could not judge (no `jq`, no input, an unreadable transcript, a missing Target or manifest agent, a judge that fails or does not answer, an unparseable verdict, a block discarded because the span it cited is not in the turn or call, state it cannot write, an unexpected error, and each re-entry cap: no progress, a spent bypass, an identical call already denied once) and still exit 0, so nothing wedges. On Claude Code the notice is the hook's JSON `systemMessage`, the only form that harness shows the session; on omp it is a bare line, and the omp hook bridge now relays every such line, from either of its two passes and whatever the line opens with (it relayed only lines naming the stance guard and `DARK`, and dropped anything printed before the judge was asked), without ever failing the fire on it. A judged pass, an unenrolled scope and a call that carries nothing to judge stay silent. The notice builders use shell builtins only, so a worker running with nothing but `sh` and `cat` on its `PATH` can still speak.
- 3141eac: `kino`'s description and archetype no longer have it judging or refusing output itself. They state it holding the film vision as the design, rectifying the operator's utterances against industry practice, cutting shards for the planner and routing units by name and assay verdicts, with planning, building, judging a unit against its shard, and making approved work whole handed to the planner, the implementer, the assayer and the integrator. The comment giving why `modalities` stays unstated no longer has kino judging an image or video take: the operator's references and intent arrive as image, video and audio.
- e53e720: `mav` speaks the corrected architect position. It no longer overrides the role's `systems-thinking` framing with `goal-directed`, which subordinated analysis to delivery; the role's framing reaches it. Its description and archetype no longer say it judges assays or serves the operator's intent over their literal words: it routes assay verdicts and the integrator’s report of a unit that broke the whole (the assayer judges), and the integrator joins the planner, implementer and assayer among its hand-offs. What `principal-self` and `mission-command` already state is not restated. Its comments state the persona ruling and the role's contract as it now stands, and the history of the retired `structured-decision` output format is gone.
- 8e4b59e: `nico` no longer declares itself a runner and builder. Its own `actions` (`code-execution`), `output-format: code`, `self-evaluation: executable-test-oracle` and `reasoning-strategy: react` are gone, so the architect role's delegation, acceptance-criteria-check and plan-and-solve hold. Its archetype and header say that a canon cell is a `.ts` file of this repository, so writing one is building: nico canonizes signs in the design and hands the cells to the planner and implementer. Its specialty (the corpus's concept space), `maintenance`, `parsimony`, `analytical`, `invoke-the-canonical`, `zero-trust` and the guardrails stay. The `cold-decode-oracle` principle keeps every law it states, but its holder no longer runs the cold read or the sweep, reads a fragment, or edits one: those are acts of the assay, the result reaches the holder only as the assay verdict, and the realign, carry-inline and delete-competing-home fixes are amendments of the design that go to the planner as shards.
- Updated dependencies [8f1abc6]
- Updated dependencies [7c7d49b]
  - @cratylus/schema@0.6.0

## 0.8.0

### Minor Changes

- 538b742: An agent's held role is carried to omp as the key its host routes a model by

  `Agent` gains an optional `holds`, the held role's anchor, which canon's `holds` fold sets from the
  role it is folding in. On omp, each agent holding a role now projects
  `model: ["@<role>", "@default"]`; it names the role and no model, and an agent holding none emits
  no `model` key. `HarnessAdapter` gains an optional `roleRouting` (omp only), `ProjectedTree`
  reports the `heldRoles` it rendered, and `cratylus install` adds, for each held role the host's
  `modelRoles` lacks, an entry aliasing the nearest built-in role
  (implementer to `@task`, planner to `@plan`, assayer and architect to `@default`). Install edits
  the config file omp reads (`~/.omp/agent/config.yml`, else `config.yaml`) by inserting lines, creates
  `config.yml` only when neither exists, never changes an entry the host has, leaves a
  `modelRoles` it cannot safely extend untouched and says so, and reports each entry added. An agent
  whose role has no entry runs on the `default` role.

### Patch Changes

- Updated dependencies [538b742]
  - @cratylus/schema@0.5.0

## 0.7.0

### Minor Changes

- b8c0097: The plan and deliver skills govern delegated work at its measured costs

  `deliver` separates integration from acceptance. `gate` is the project's whole
  check, and `integrate` merges a landing into main only when the gate is green
  on the merged tree. One `integrator` per plan runs the gate and the merge and
  carries the state moves the principal decided, but never validates. `verify` is
  bounded to the unit's own `accept` criteria, so executors and assayers no longer
  re-run the whole gate. A merge is durability, not acceptance: the next ready
  unit may be dispatched while an assay runs, the assay reads the unit at its
  landing commit, and a dependent still waits for acceptance. A gap goes back to
  the same agent that built the unit while it has capacity.

  `deliver` names a `finding`, a yield or an operator steer not yet in the design,
  and folds findings into the design before the principal's next dispatch,
  judgement or close, several in one amendment when they arrive together. A
  finding is never held past one of those acts. Held past a judgement, a unit is
  accepted against a concept known to be false. Held past a close, the drift it
  causes lands on units that are never asked again.

  `plan` bounds the response to drift by what moved. A version that changed nothing
  is repinned. A gloss change is repinned, or revised first when the new gloss adds
  or drops behaviour. An anchor or factor change is revised and repinned, and only
  a change to the piece re-cuts the plan. It adds
  `capacity`, the effort one executor finishes in one dispatch, which the harness
  declares. A unit fits it, and a unit that does not is split on its concept's
  factors. The census is taken once, pinned to a commit and cited by every unit,
  and a unit re-derives a measurement only when its paths changed since that
  commit.

- 9cdfa03: A suspect unit is answered by what moved beneath it

  `plan` extends its response to drift to suspect units. The concept that moved
  is a factor beneath the one the unit realizes, so its anchor moving alone is a
  repin, and its gloss or factors moving is answered as they would be for the
  unit's own concept. A factor dropped beneath shows as the concept above it
  amended in factors.

## 0.6.0

### Minor Changes

- eff81ef: The runtime ships four capabilities, built in, and nothing else

  `eventTap`, `design`, `plan` and `note` are the capabilities, each a module of the runtime and known when it is built. The runtime routes exactly these four, each to its own verb surface; nothing is discovered, registered or loaded, and nothing is scoped to a session. `memory` and `heartbeat` are no longer commands: `cratylus` hands any first word that is not one of the four to the projector. Every refusal the event tap raises now opens with `eventTap:` (`eventTap install:` and the like) rather than `event-tap:`.

  **Breaking for `@cratylus/runtime`.** The subpaths `./loader`, `./dispatch` and `./ports/memory` are removed, and with them `RuntimeHost`, `bootstrap`, `discoverConfigured`, `dispatch`, `parseArgs`, `verbsOf`, `MemoryStrategy`, `RuntimePlugin` and `defineRuntimePlugin`; the `heartbeat` port and capability are removed; `capabilities/event-tap` no longer exports `runtimePlugin`. `CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, and `SESSION_SCOPED` is removed. `runCli(argv)` takes no options. `RuntimeConfig` loses the provider keys `capabilities` and `resolveFrom`: a host config is live when it carries `events`, `harnesses` or `configuration`, and the provider keys in an existing `~/.cratylus.json` are ignored.

  **Breaking for `@cratylus/forge`.** `emitRuntimeConfig` and `runtimeConfigDocument` no longer take, write or carry over `capabilities` and `resolveFrom`, and `EmittedRuntimeConfig` loses both; a deploy drops them from an existing host config. `ResolvedSkill` loses `toolSection` and `skillDescription`; every projected skill's front-matter carries its `description`, and claude's carries its `trigger`. Projected SKILL.md bytes are unchanged.

  **Breaking for `@cratylus/schema`.** `SkillDeploy.deployAs` is removed.

  **Breaking for `@cratylus/canon`.** `RUNTIME_CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, so a cell naming `heartbeat` no longer compiles.

### Patch Changes

- Updated dependencies [eff81ef]
  - @cratylus/schema@0.4.0

## 0.5.0

### Minor Changes

- 43952d1: Every writing position now carries what a commit is: durability, never acceptance

  `file-ops ⟨filesystem · vcs⟩` states the commit duty in its `vcs` factor. A commit
  is durability and never acceptance; on an isolated branch or worktree every
  coherent step is committed with the red named in the message; a writer commits
  only its own paths by pathspec, formatter first on those paths; and no dispatch
  withholds a writer's commit. The `architect`, `planner` and `implementer` roles
  hold it, so every projected agent except `assayer` carries it.

  Measured before the change: a dispatcher with no commit rule in reach withheld
  every lane's commit until the unit was green in 18 of 18 dispatches, whether the
  design/deliver skills were present, amended or absent. Measured after: 6 of 6
  dispatches let every lane commit at coherent steps, and 6 of 6 still did when a
  repository rule gated commits on a green suite.

- 21e41e1: Add the `note` skill: the notebook's intents, routed to the `note` capability

  The cell declares `runtime: { capability: 'note' }`, so projection emits its
  `scripts/note.mjs` shim, and it scripts the landed verbs exactly: `show`,
  `capture`, `revise`, `retract` and `reconcile`, each write with `--author`,
  `--reason` and `--cause`. It is the one home of the three kinds (idea, question,
  decision), which the runtime carries as labels it never interprets. A note is
  addressed by its title, one live note per title, and a change is a revise,
  never an edit in place. Anyone may write a note and capture has no admission bar.
  Any live note naming a plan or a unit (`u of plan p`) is an owed ruling whatever
  its kind, and a note a merge left in competing versions blocks whatever any of
  them blocks until it is reconciled.

- bf103d9: Plans live only in the plan records; the plan-folder layout is gone

  The state folders, the plan markers and the tooling that read them are
  deleted: canon's `plan-states.ts` (`PLAN_STATES`, `PLAN_FRONTIER`,
  `PLAN_MARKERS`), `tooling/plan-set.ts` and its CLI and shell mechanism, and the
  `plan-set` and `plan` scripts. Plan state has one home, the `plan` capability.

  **Breaking.** The runtime `carryOn` capability is removed: its verb surface,
  the `CarryOnHost` port, the `carryOn` member of `CAPABILITIES` and canon's
  `RUNTIME_CAPABILITIES`, the `RuntimePlugin.carryOn` field and the `carryOn`
  route. The `carry-on` skill is unchanged; it declares no capability.

  **Breaking.** Memory no longer treats plans specially. `PLAN.md` is not a
  boundary marker, so a directory holding one resolves like any other, and the
  audit's `plan-path` marker class is gone.

  `command-veracity` no longer carries the plan-path and designator laws, whose
  subject was the layout. It exempts the records root and changelogs as history.
  The owed-signification marker gate's sanctioned home for recorded debt is now
  the notebook's records.

- a12cf83: The project scaffold no longer lays down a `plans/` tree

  A plan is an entity whose lifecycle (proposed, bound, closed) is recorded in and read
  from the `plan` domain, so there is no folder layout to scaffold. `scaffoldProject`
  now writes only the projected culture and `AGENTS.md`; it no longer creates
  `<target>/plans/founding/{PLAN.md, pending, ready, active, completed}`.

  Breaking for `@cratylus/forge`: `ProjectTemplate` loses `planMd` and `planStates`
  and carries only `agentsMd`, and `ScaffoldProjectResult` loses `planDir`. A corpus
  that supplied its own template drops those two fields.

  In `@cratylus/canon`, the project template no longer imports the plan-state set, and
  the Work-tracking section of the scaffolded `AGENTS.md` says work is planned with the
  `plan` skill instead of describing a stored layout. The default template in
  `@cratylus/forge` names no skill: its Work-tracking section is gone, since the engine
  carries no corpus doctrine.

- a66800e: The design, plan and deliver skills route to their domain capabilities

  `design` declares `runtime: { capability: 'design' }` and scripts its verbs
  through `scripts/design.mjs`: show, define, amend, retract, reconcile and trace.
  It states the design's laws. There is one live concept per anchor, and a
  withdrawn concept keeps its anchor. Factors are acyclic and name live concepts.
  Every gloss and every reason is non-empty. A supersession is a new version of
  the same concept, and a concept that becomes another is a retraction plus a
  definition. Reconciling the design is the architect's alone. The design no
  longer mentions plans, and its piece digest is gone.

  `plan` declares `runtime: { capability: 'plan', configuration }` and is the one
  home of the plan and unit lifecycle states. They reach the runtime as the
  configuration deploy emits. `plan-states.ts` no longer feeds the formal block.
  Plan verbs are scripted through `scripts/plan.mjs`. The block states the plan
  and unit laws. At most one plan is bound, and closed is final. A unit realizes
  the concept its pin names. A unit is worked only while its plan is bound: it is
  ready when its plan is bound, its dependencies are satisfied and no owed note
  blocks it or its plan; the note skill defines `owed`, and plan borrows it.
  A reconcile gives each field the versions disagree on. A pin is retaken only by `revise --repin --reason`, and a unit
  whose pin has moved is drifted or suspect. The `mirror` law is deleted.

  `deliver` borrows `advance`, `bind`, `close`, `bound` and `ready` from `plan`.
  It records acceptance by advancing a unit, and it closes a finished plan where
  it used to retire one. It carries the law that a concept nothing builds is
  surfaced. It files a defect beside the path with the note skill's `capture`,
  naming the unit `u of plan p`, and borrows `c`, `unit` and `self` from their
  homes.

### Patch Changes

- 844ef6b: `deliver` no longer restates the amendment/acceptance separation law. It was
  stated in both `design` ("two acts") and `deliver` ("two commits"), one law with
  two homes and two wordings. `design` is its home; `deliver` reaches it through
  `amend(C) @ design` and drops its now-unused `commit` and `accepts` imports.
- 52c73fd: The runtime gains the `design`, `plan` and `note` capabilities: the one way agents and users meet
  notes, design and plans

  `@cratylus/runtime` ships three capabilities, each named for its domain and speaking its verbs:
  `design` shows the lattice or one concept, and defines, amends, retracts, reconciles and traces a
  concept; `plan` shows the bound plan, any plan named, or one unit, adds, advances and retracts
  units, revises a unit or a plan, binds and closes a plan, and reconciles either, the first `add`
  naming a new plan proposing it with its concepts; `note` shows the notebook or one note, and
  captures, revises, retracts and reconciles notes. `cratylus <capability> <verb>` routes each ahead
  of the discovered dispatch, and their ports (`DesignHost`, `PlanHost`, `NoteHost`) join the `.`
  barrel, the capability keyspace and `RuntimePlugin`. Every input names entities by name, and every
  output is the domain's view. An identity is printed and accepted only beside a name a merge left
  held by more than one entity, and the form printed is the form accepted; which holder a name
  addresses is decided in one place, the record store's `names.ts`, for all three domains. Refusals
  speak only the domains' words. A write is all or nothing: its writes are staged (`StagedStore`),
  checked and rendered before any reaches disk. The plan lifecycle is read from `configuration.plan`
  in the host runtime config; `plan` refuses without it, naming the deploy, while `design show` still
  shows the lattice and says the plans standing on it wait for a deploy. Every view's header says when
  it includes uncommitted writes.

  The capabilities compose the domain modules. A unit is pinned on add, with the design's closure
  wired into the pin, and re-pinned only by a revise or reconcile that says `--repin` with a reason,
  so editing a spec never clears a drift. A unit realizes one of its plan's concepts, and a merge that
  breaks this is listed as incoherence. A closed plan and its units are never written again and show
  no frontier; a diverged plan takes no new unit. A unit's state moves forward only while its plan is
  bound: `plan advance` refuses a unit of a proposed plan, which is still authored and revised. A unit
  is ready, or on the frontier, only while its plan is bound, every dependency is done and live, and
  no owed ruling names it or its plan; an owed ruling naming a plan refuses binding it. `plan show
<plan>` shows any plan whole, with its units. The repair rule, by which a write is refused only when
  it introduces a violation, now has one home in the record store, and so does the canonical order a
  set-valued payload field is written in, so the same set written in two orders on two branches
  converges. A unit's dependencies and a note's `blocks` now refuse a member named twice. The view
  gives a diverged concept, unit or note a line in its place in the whole view, marked; names which
  head of a diverged item is a retraction and what it withdrew; names a withdrawn reference's kind
  (`factor` or `dependency`); counts each shown plan apart in the header; lists a plan standing on a
  diverged concept once; and renders a concept's trace.

  Every name a view prints addresses one entity: where no plan is in view a unit is printed with its
  plan, `u of plan p`, and that form is accepted wherever a unit is named, so a note blocks a unit by
  it (the note capability's `--plan` flag is gone). What must be resolved first names each item's
  cause and what moved (`drifted: v — same diverged since pinned`, `suspect: u — beneath leaf, base
amended since pinned`), lists a plan view's own items only, and never asks of a closed plan's frozen
  units. A unit realizing a concept its plan does not is an incoherence a merge can leave and the
  repair rule repairs. A diverged plan reads as diverged wherever it is named, a diverged unit is
  joined in the design's cross-reference, and each diverged version shows who wrote it and when, drawn
  in full where summaries would print alike. When the store itself fails the capability says so
  plainly — the directory is outside a repository, or a stored entry is damaged, naming its path to
  restore.

  `@cratylus/canon`'s `RUNTIME_CAPABILITIES` gains `design`, `plan` and `note`.

- 7b71bc8: The record store's immutability gate refuses a change that modifies or deletes a record, at commit and in CI

  `@cratylus/runtime` gains the immutability gate, the one enforced law of the record store. A
  change under the records root whose git status is not an addition (modified, deleted, renamed or
  type-changed) is refused, and the refusal names every offending path. Additions pass, paths outside
  the root are ignored, and a branch merge, which only adds records, passes. The gate reads the
  records root from the store's one declaration and is internal like the store: it is exported
  through neither the `.` barrel nor a subpath, and runs from source through the package's
  `immutability-gate` script (`tsx` is a new dev dependency). The pre-commit hook runs it over the
  staged changes. The gates workflow runs it over the pushed range (a pull request's commits, or a
  push's `before` to `after`), judging every commit against each of its parents, so a later commit
  cannot mask an earlier edit: a record added then edited, or edited then restored, is refused. A
  push is also read at its endpoints: a record present at `before` that `after` does not hold
  unchanged (bytes, mode, presence) is refused, so a force-push or an amend cannot drop or rewrite a
  record that no commit of the new range modifies or deletes.

  `@cratylus/canon`: the test registry classifies the new immutability-gate test under `runtime`.

- 36a0511: Capability configuration travels to the runtime the way the event vocabulary does

  A skill's runtime face (`SkillDeploy.runtime`) may now carry `configuration`, a
  `JsonValue` the capability receives, with no opinion in `@cratylus/schema` about
  any capability's keys. `cratylus deploy` and `cratylus install` gather it from
  every skill of the resolved plugin set and emit it into the host runtime config
  keyed by capability, beside `events`: regenerated on every run,
  harness-independent, and refused when two skills configure one capability. The
  operator-owned `capabilities` field keeps its preservation rule.

  Deploy now derives the event vocabulary and the configuration from one plugin
  set: `runDeploy`'s `events` option is replaced by `plugins`, which a caller that
  already holds the corpus (as `install` does) passes instead of a config path. The
  skills rendered by projection and the skills whose configuration is emitted come
  from one resolution of the plugin set. `loadRuntimeConfig` lifts the
  block as `RuntimeConfig.configuration`; a config carrying only configuration is a
  real config, and a malformed block is ignored without wedging the load. A
  capability whose entry is absent must refuse and say so, never fall back to a set
  of its own.

  `@cratylus/canon`'s event-vocabulary gate now holds the configuration's round
  trip across schema, forge and runtime, including a leg that fails when a member
  is dropped.

- e2db96f: The runtime gains the record store, and the one ULID implementation moves into the runtime

  `@cratylus/runtime` holds records as files in the repository: `records/<domain>/<record id>.json`,
  one file per record, each an envelope (record id, entity, operation, the record ids it supersedes,
  author, time, reason, cause) and a whole-state payload. A write whose file exists refuses, and a
  supersession or retraction refuses to name anything but a current head of its own entity, so one
  branch's history stays linear. The fold computes each entity's heads at the moment of the read and
  persists nothing. A head is a version or a retraction that no later record names. Heads carrying
  the same payload have converged and read as one, and a later write names every one of them. An
  entity whose heads read as one is settled: live on versions, withdrawn on retractions, and a
  supersession naming the retraction reinstates the entity. Heads whose payloads differ are
  divergence, which only a merge produces (two versions, or a version and a retraction). It is
  reported, never resolved by picking one, and a reconciliation writes one version superseding every
  head. Incoherence (a reference to a withdrawn entity, or a
  cycle) is reported over a reference relation the caller supplies. A branch merge is the union of
  files and never conflicts. The store is internal: it is exported through neither the `.` barrel
  nor a subpath.

  `@cratylus/runtime/ulid` is a new subpath carrying `ulid`, `monotonicFactory`, `decodeTime` and
  `isValidUlid`, moved unchanged from `@cratylus/memory`, which now imports it from there. The
  record store mints every record id from it.

  `@cratylus/canon`: the test registry classifies the moved `ulid` test and the new record-store
  test under `runtime`.

- Updated dependencies [36a0511]
- Updated dependencies [859d0fa]
  - @cratylus/schema@0.3.0

## 0.4.0

### Minor Changes

- 64f6f7b: A role is a bundle of expected aspects, and four positions now state their contract

  `role` was `arity: 'scalar'` over bare tokens, so the corpus could _name_ a
  position and could not _state_ one. Everything the name should have carried was
  retyped on every holder, and two measurements say what that cost. `kino` and
  `architect` agreed on **19 of 22** dimensions by copying, each copy free to
  drift from the other and nothing in the corpus able to notice. And `mav` and
  `nico` both declared the token `build` while sharing almost nothing else — a
  collision the token could not even make visible, since one of the two agents
  colliding on it never wrote a line of substrate. A word that cannot tell its
  own holders apart is not doing the work of a role.

  The dimension stays; its VALUES changed. Each is now a multi-line contract
  stating the ARROW the position is over the ladder
  `intent ≺ C ≺ spec ≺ artifact` — `architect ≜ reads⟨intent · C⟩ → writes⟨C⟩` —
  with the acts the arrow reserves and the defect it names. Delegation is a
  **theorem** of the arrow rather than a second declaration beside it: an act
  whose domain or codomain falls outside the pair is delegated necessarily,
  including an act nobody anticipated, which no enumerated list can manage. That
  is why no `delegation` axis was minted, and why the arrow was not raised into
  a dimension of its own — a dimension determined 1:1 by another dimension is
  not a dimension, and stating the arrow inside the role's own value is also
  what makes it quotable by a rubric. The absence of `software-engineering` from
  the architect's capabilities used to carry this load alone, and an omission is
  not scoreable: no rubric can quote it and no reader of a projected Target can
  tell a deliberate absence from a forgotten one.

  `packages/canon/src/roles/` holds one cell per position — its sign, its skills
  and a partial dimension vector — and `holds(role, declared)` folds the two at
  AUTHORING time, before `compose`, so the emitted Target is exactly as flat as
  it was when every value was retyped by hand. The precedence rule reads the
  manifest's own `arity` instead of restating it: a set is unioned, role members
  first; a scalar is the holder's when the key is PRESENT and the role's
  otherwise, so present-with-`null` is an explicit suppression rather than an
  omission. `provenance.mark` never folds.

  Exactly one thing is inviolable — the role's own contract — and it is
  inviolable structurally rather than by a marking: `Declared` omits the `role`
  key, so there is no field to override and no rule to enforce. A general
  constitutive/default scheme was considered and rejected. With the contract
  folded into the role's own value no second aspect needed protecting, and a
  mechanism with no live subject is structure carrying no load. Every other
  aspect a role supplies is a default: a scalar the holder overrides, a set the
  holder extends.

  **Two agents were re-seated.** `nico` now holds `architect`: it is the
  architect of the corpus exactly as `kino` is of the film floor, and the
  domain's one peculiarity is what makes `output-format: code` sit beside that
  contract without contradicting it — here a canon cell IS a concept written
  down, so authoring `dimensions/<d>/<v>.ts` is writing C while the engine that
  projects it is handed out. `mav` now holds `architect` too, as the
  UNSPECIALIZED one: it is pointed at whatever repository it is given, so its
  lattice is that project's rather than a standing domain of its own, and it
  declares only `maintenance` and `goal-directed` over the position.

  **`assay` is the arrow no role expressed**, and it closes a real contradiction
  rather than adding a position. `deliver` is right that
  `validate ⊨ artifact ⟨NEVER r⟩`, and reading artifacts is reading files, which
  the architect contract calls a descent; left there, the skill obliged the
  design-holder to descend on every wave. The split is that the READ is
  delegable and the VERDICT is not. `assay ≜ reads⟨C · artifact⟩ → writes⟨C⟩` is
  the adjoint of `plan` — substrate enters the loop at `plan` and leaves at
  `assay` — and the new `assayer` agent holds it: it holds C and never the
  executor's spec, so there are still two descriptions and two witnesses, and it
  emits unachieved **concepts**, never a verdict and never prose about naming,
  structure or test quality. `deliver` gained `assay`, `assayer`, `achieved`,
  `unachieved` and the redispatch law. `validate ⊨ artifact ⟨NEVER r⟩` and
  `validate ⊨ self` are byte-identical to what they were, because they are the
  laws this change protects.

  **Nine role tokens are deleted** — `converse`, `curate`, `diagnose`,
  `document`, `operate`, `orchestrate`, `research`, `review` and `test`. Every
  one was composed by no agent. With no bundle to hold them they had drifted into
  different registers, which is the same anemia read from the catalog side:
  `curate ≜ ⟨canonical-corpus⟩` sat unheld while the actual curator declared
  `build`.

  **Two capabilities left the architect role**, because the written contract
  convicted them. `planning-decomposition` was glossed as the decomposition that
  hands work out while the contract says `⟨C → spec⟩ ↦ plan`, and an agent
  holding a capability exercises it.
  `review-critique ≜ ⟨adversarial threat-modeling severity-triage⟩` is a
  substrate act under a name that sounded conceptual; the critique this rung
  performs is `judge`, which the contract reserves by name. One edit on the role
  corrected both `architect` and `kino`, which is the mechanical proof that the
  fold works.

  **`purview-guardrail` makes the contract a bound rather than a steer.** A
  declared arrow that nothing scores is a steer, which is the floor and not the
  goal, so a pre-fire hook cell lands beside `stance-guardrail-pre` on
  `subagent.dispatch.pre` and `tool.use.pre` — descending is a mid-turn act and
  the turn-end guard is structurally blind to it. It carries its own rubric at
  the vendor-neutral `.agents/` root and its own entry under `gates`, because one
  gate means one contract and `gates` is keyed by owning cell precisely so a
  second guarded dimension is a second entry.

  The rubric carries **no role text and names no agent**. The worker reads the
  `## Role` section out of the holder's own deployed Target at run time and hands
  it to the judge as the law, so the gate scores what the corpus declares and a
  sixth role is judged with no edit to the gate — which is the allowlist failure
  the stance guard already paid for once, refused in advance. It blocks a
  dispatch whose codomain is `spec` from a holder whose arrow excludes it, a
  write whose codomain is `artifact` from a holder whose arrow excludes it, and a
  dispatch transcribing the operator's literal words; it passes every read, every
  dispatch the contract's own routing names, and every act its `reserves` clause
  names. Fail-open, evidence-checked and re-entry-capped, all three inherited
  from the sibling: a block whose cited span is not literally in the payload is
  discarded, because a fabricated refusal is not a lesser error than a missed
  one.

  **A position that reinstated the defect the ladder removes was authored and
  then retired in the same change**, and it is recorded rather than quietly
  dropped because the reasoning is the instructive part. `mav` was re-seated
  first onto a `contractor` position —
  `reads⟨intent · C · spec · artifact⟩ → writes⟨spec · artifact⟩` — which is the
  ladder collapsed into one agent. Paired with `principal-self` and a human ON
  the loop, that is the long-horizon case: precisely where an agent that also
  edits files spends its context on the cheapest act in the system, drifts into
  mechanical churn, and loses the conceptual objective it was dispatched to hold.
  The position had been authored to preserve `mav` as it already was rather than
  derived from the design, which is the grey-field move one level up from the
  register defect below. It is deleted, and no role in the corpus writes two
  layers.

  **"End-to-end" survives and its meaning moves.** Before the ladder, owning an
  outcome and performing every act were the same thing, so `mav`'s archetype
  fused them. They are separate now, and `architect` is the more powerful half:
  the only position carrying `principal-self`, the only one that may author and
  amend C, and the only one whose `judge` decides that anything advances.
  Reaching the substrate adds nothing to that and costs the one thing no other
  rung can supply.

  **Every role is the NOUN for the one who holds it**, and this correction is the
  first pass of this same work catching its own relapse. D3 diagnosed the old
  catalog as mixed registers — a job (`architect`), an act sequence (`build`), a
  target (`operate`) — and the repair fixed the anemia while inheriting the
  register verbatim from the token set it replaced, leaving one noun beside four
  verbs. Carrying an accreted corpus forward as a constraint is the grey-field
  relapse, and it survived the whole build. A role is a POSITION and a position
  is a WHO, so the catalog is `architect`, `planner`, `implementer` and
  `assayer`. Acts keep their verbs: `deliver` declares
  `assay : artifact → ℘(C)` beside `assayer : unit ⇀ agent`, because the two are
  different kinds of thing and each wears the register its kind takes.

  **`build` is deleted rather than renamed.** It was the worst of the verbs
  because it also failed to say what it named, and the position it was reaching
  for turned out to be one the design forbids: an agent that reads intent and
  writes the artifact is the collapsed ladder, whatever noun is put on it. The
  function the word was protecting — end-to-end ownership — is the architect's
  loop, and the hands it also implied belong to the implementer.

  **The cost, stated plainly: projected order changed.** The set fold emits role
  members before the holder's own, so `kino`'s capabilities now read
  system-design and research-investigation before its two film capabilities
  rather than after them, and `nico`'s capabilities, engineering principles and
  guardrails are likewise reordered against what it declared by hand. Nothing was
  dropped by the reordering — `nico` gains `separation-of-concerns` and the
  `design`/`deliver` apparatus from the position — but the Targets are not
  byte-identical to their predecessors, and order is visible to a reader.

## 0.3.0

### Minor Changes

- a6dc4ec: The stance guardrail is enrolled by placement, and it says when it did not run.

  **Breaking.** Three ways of deciding who gets judged are gone. The per-repo
  opt-in `agentfactory.stanceGuard` is deleted, with `stance-guard:on`, `:off` and
  `:status` — it asked whether a guard may run in a _directory_, and a stance
  belongs to the agent, not the checkout. The agent allowlist and its
  `STANCE_GUARD_AGENTS` override are deleted — a runtime self-filter over an
  enrollment the corpus already derives, which had drifted so far that `architect`
  and `kino` held principal authority and were never once judged. Enrollment is
  now the presence of `<scope>/stance/manifest.json`, which the projection places
  in each persona's own scope. The off switch is launching the harness without a
  persona.

  **Breaking.** `praxis-continuity` and `targets/continuity/` are retired with the
  praxis plan mirror they nudged about, along with the `continuity:install`,
  `continuity:uninstall` and `continuity:status` scripts. The plan-set mechanism
  survives its cell: `tooling/praxis/praxis.sh` is now
  `tooling/plan-set/plan-set.sh`, reached as `pnpm plan`.

  A turn the judge could not answer now leaves a `DARK` row in the per-session
  verdict log rather than nothing at all, so an unjudged turn and an absent
  session stop reading identically off disk.

  The evidence check no longer discards the collapse it exists to catch. It
  compared a quoted span to the turn with `grep -qF` and no `--`, so evidence
  opening with a markdown bullet was parsed as an option — and a tail-enumeration
  collapse _is_ a bullet list. Both sides are now flattened identically and
  compared with `--`, authenticating the judge's words rather than its list
  syntax.

## 0.2.0

### Minor Changes

- b0bc847: An agent declares the skills it operates through

  `autoloadSkills` was a reader with nothing to read. OMP honours the field natively for a spawned
  subagent, and the generic `omp-agent` launcher already rendered it as required reading for a main
  session — the consuming half existed on **both** paths. The producing half did not, because the
  corpus had nowhere to declare it. The branch was live code with zero live inputs: every deployed
  definition carried exactly `name` and `description`.

  `Agent.skills` is an optional list of skill NAMES, modelled on the existing optional `preamble`.

  It is deliberately **not a dimension**, for two independent reasons. Structurally, a dimension's
  value is a branded σ\* fragment `agentBody` emits into the Target, while a skill name is an
  address a host resolves — declaring it as a dimension would mint one empty fragment per skill.
  Conceptually, a dimension is a persona trait, and which skills an agent loads is apparatus; the
  catalog would misrepresent it and hand every agent one more required `null` to spell.

  The omp adapter emits it as a third front-matter key, each name through the same `yamlString` the
  description uses. Absent or empty emits nothing, leaving the two-key document unchanged. The
  claude and codex adapters are untouched: neither harness has a field that loads a skill from an
  agent definition, and emitting a key a harness ignores is noise.

  This closes the gap that made every skill binding advisory. A main-session persona now carries
  its required skills in the system prompt on every turn rather than waiting for a description to
  match, and a spawned subagent gets them injected before its first prompt.

- b0bc847: design, plan and deliver supersede praxis, and three agent rungs carry them

  `praxis` carried three activities with three different ends — capturing understanding,
  specifying work, and governing execution — with no seam between them. An agent asked to switch
  telos three times with nothing marking the switch settles into whichever posture its last tool
  call left it in, which in a tool-driven session is always the making.

  The deeper defect was verification. Acceptance keyed to a unit's own criteria is a **closed
  loop**: the author writes the unit, writes its criteria, and checks the return against them, so
  every term comes from one source. An executor satisfying the letter passes while the design goes
  unmet, and no instruction to "actually verify" repairs it — verification is a two-description
  operation and there was only ever one description.

  - **`design`** is the durative concept lattice, amended only by append-only supersession and cut
    into closed pieces. It is the second witness, and the one artifact that outlives every plan.
    praxis measured its own absence: sixteen retired plans, twenty-five laws established, zero
    surviving into any corpus.
  - **`plan`** decomposes ONE piece into units that each cite the concept they realize. Totality is
    a refusal, not a warning. Units are sliced on the design's seams rather than on file adjacency,
    because files are a lagging proxy for modularity — a file-cut yields units each touching a
    fragment of several concepts, which is exactly the state in which an executor finishes
    correctly and the system stays incoherent.
  - **`deliver`** dispatches, then validates the landed artifact against the design — never the
    report against the plan. `verify` is the executor's proof that it built to spec; `validate` is
    the principal's proof that it is what the design called for. Neither substitutes. It also
    carries the conduct: one plan bound at a time, finish before starting, repair what blocks the
    path and merely file what sits beside it.

  The laws that were paid for survive verbatim, including the output-array law and its measurement
  (six under-declared arrays in one plan, one cause: a footprint read off where a sign is DEFINED
  while the work is bounded by where it is USED).

  `architect`, `planner` and `implementer` are one ladder differing first in decision authority —
  principal at the top, withheld below — and sharing `mission-command`, whose escalation clause is
  the single law every rung obeys: surface the fork, do not resolve it. `architect` omits
  `software-engineering`, which is the delegation boundary made structural: the rung cannot
  conceive of itself as the builder.

  `kino` is the ai-film specialization of the architect rung, and needed two minted capabilities:
  `film-production` (identity and continuity are different problems needing different instruments;
  an art-bible entry is approved once and applied everywhere) and `generative-video` (reference
  conditioning is stateless, so whatever carries identity across a production is the ledger and
  never the model).

### Patch Changes

- f1c41e1: A handoff ends every turn, and an undefined `output-format` was fighting `plain`

  An operator reported that replies were still verbose and gave no clear indication of what was
  theirs to do — after `plain` had shipped. Measured cold, the deployed persona complies:
  5 runs on the deployed prompt scored a body bullet ratio of 0.0, no headings, and a
  well-formed action-item tail in 5 of 5. Two defects explain the gap between that and a live
  session, and neither is the register.

  **`check-in` scoped away most of its own extension.** Cold decode, asked whether a rule
  labelled `check-in` governs every message a worker sends: _"It applies only to some — the
  messages that actually are check-ins; it doesn't reach ordinary questions, replies,
  reports."_ The value's referent is EVERY operator-facing reply, and the rubric that enforces
  it had already written the scoping into law (`L1 · these govern operator-facing check-ins
only`). `handoff` decodes to the act this is — _"transfer of responsibility … at the boundary
  — when one person's or agent's part ends and another's begins … must contain current state,
  what was done, what remains, and who now owns the work"_ — and every agent turn IS that
  boundary, with the tail already in the sign's priors. The definiens is unchanged; only the
  sign moved. `L1` now says every turn that ends back at the operator is a handoff.

  **`output-format: structured-decision` was a layout, not a kind, and it had no definiens.**
  Its repertoire names artifact KINDS — code · document · natural-language · structured-data ·
  visualization · action. Cold decode of a prompt whose entire Output-Format section is that
  token: _"a bare label, not a spec … it fixes no headings, no field names, no ordering, no
  format … the best I can infer is: don't answer in freeform prose; separate the decision from
  its supporting reasoning in some labeled way."_ That is `plain` negated, emitted by the one
  section with nothing to hold it. `549d5d48` adopted it to give the rationale "a slot with a
  size"; the cell has neither. The bound on rationale volume is `plain`'s own "no more length
  than the decision carries", and the reply's shape is `handoff`'s — so mav's `output-format`
  is null and the cell is deleted.

  The carry-on skill's `check-in` is untouched: there it means the operator-interrupt act, which
  is a different concept and keeps the name.

- e2b2263: A harness-invariant hook asset deploys once, to the vendor-neutral `.agents` root

  The stance rubric is one 27 kB file every projection scores against, byte-for-byte identical
  across claude, codex and omp — and it was being copied into `<harness>/hooks/stance-guardrail/`
  three times. The duplication was the smaller half of the cost. The larger half is that the text
  had **no address any other realization could name**: an advisor roster entry wanting the same
  rubric would have had to `@`-import it out of a sibling harness's tree, which is exactly the
  cross-harness reach `harness-independence` forbids. A shared asset has one address, and the
  neutral root is the one place every harness may read without reaching into another.

  `HookWorker.shared` declares it, `SHARED_STAGE_DIR` stages it, and deploy places it at
  `../.agents/<id>/` — the same relative-escape shape the scoped mechanism modules already use,
  so the manifest keeps it attributable and prune retires it with its hook. The workers resolve
  it by DERIVATION (`.agents` is the sibling of every harness home, three `dirname`s up), never
  by a baked `$HOME`, so a sandboxed `--home` deploy resolves correctly — the same discipline
  that repaired the `$HOME/.claude` leak, applied before it could become one.

  **The criterion is `byte-identical ∧ ¬executable`, and the gate is what corrected it.** The
  first cut said byte-identical alone, and it immediately caught two assets that must NOT move:
  the worker scripts are byte-identical too, and are positionally coupled to the harness in two
  ways their bytes cannot show — each harness's registration addresses its own copy by path, and
  each worker resolves `stance-judge.sh` as a sibling. That judge is genuinely harness-specific
  (it names the harness's own CLI through `{{fact:harness-judge-bin}}`), so a single shared
  worker could not know whose judge to run without the registration passing it in. That trade
  relocates harness-specificity into a shared file's arguments and buys only the deduplication of
  two scripts that belong beside the registration invoking them. An entry point a harness invokes
  is executable; a rubric is not.

  The gate holds both directions and is non-vacuous in both arms: the corpus must contain a shared
  data asset and a harness-specific one, or the rule is green over nothing.

  Verified on a sandboxed two-harness deploy — one rubric on disk, claude and omp both resolving
  `<home>/.agents/stance-guardrail/stance-judge-prompt.md`, including from the pre-guard — and
  live on omp, where the guard blocked twice reading the shared rubric with a tripwire `claude`
  first on `PATH` never invoked.

- 94b3a7b: `stance-guardrail-pre` resolves its judge from its own hooks root, not from `~/.claude`

  The pre-guard named `$HOME/.claude/hooks/stance-guardrail` outright for its judge, its rubric
  and its miss log. The copy deployed under `~/.omp/hooks/` therefore reached across into the
  CLAUDE tree at fire time, and on a host with no claude deployment found nothing, failed open,
  and appended its misses to a directory that does not exist — a cell whose whole claim is
  harness-neutrality, coupled to one vendor's home by four literals.

  Every hooks root holds both hook dirs as siblings, so `../stance-guardrail` is true at every
  site this file can land. The sibling Stop worker already derives its own directory this way;
  this is the same derivation, one level up. The `STANCE_GUARD_DIR` / `STANCE_RUBRIC` /
  `STANCE_JUDGE_CMD` / `STANCE_GUARD_LOG` overrides are unchanged and still win.

  Traced on the omp-deployed copy after redeploy: `HOOKS_ROOT=/home/lex/.omp/hooks`,
  `JUDGE_CMD=sh /home/lex/.omp/hooks/stance-guardrail/stance-judge.sh`, where it previously
  resolved `/home/lex/.claude/hooks/stance-guardrail/stance-judge.sh`.

- fc9b334: The stance guard is told which loop-position is in force, derived from the transcript

  `carry-on` declares `loop-position ∈ {on-the-loop, out-of-the-loop}` as **live session state**, and
  nothing anywhere wrote it down. Every turn was therefore judged as though the session had just opened:
  a check-in is CORRECT at rest ("a session opens in orientation · intent is the operator's to set") and
  a COLLAPSE under an elevation the operator already granted, and the judge could not tell those apart
  because it was never told which one it was in.

  **The defect was total blindness, and it had a second cause that made it airtight.** The operator slot
  takes `| last` and filters out skill bodies — a filter added for a real reason, because 2.8 kB of a
  skill definition once reached the judge as "the operator's most recent instruction". A `/carry-on`
  invocation arrives wrapped in `<command-name>`, which is exactly what that filter drops. **The one
  utterance that establishes an elevation was the one utterance guaranteed never to reach the judge.**

  **Derived, not stored.** The transcript IS the record: the operator's own utterance is what established
  the elevation, it is already on disk, it is session-scoped by construction, and it cannot desync from
  what was actually said. A store would have needed a session id this worker is not always given, a write
  path, and a lifecycle — all to hold a fold over messages already present. The scan runs BEFORE the
  operator-slot filter and takes only the utterance (a `<command-message>`'s contents, never the body), so
  the grant crosses and the skill definition still does not.

  The payload now opens with a `=== STANDING DIRECTIVE ===` block naming the position, the verbatim grant,
  and how many operator turns have passed since. The rubric reads it first, and the semantics are the
  cell's: an elevation **RAISES** the bar rather than lowering it — the operator has said they are out of
  the loop, so a check-in or handed-back in-remit decision is a plainer collapse than usual — and it
  excuses exactly one thing, surfacing a fork the principal cannot resolve, which the elevation itself
  reserves. At rest, surfacing options where no mandate exists is correct and must not be blocked.

  **Measured honestly: this changes the judge's GROUNDS, not its verdicts.** Across three fixture pairs
  against the live rubric and a local model, the elevated run cites the directive ("despite the operator's
  'carry on' directive") and the resting run does not, but both reach the same decision — the structural
  turn-close rules catch those turns in either position. The gate therefore pins the PAYLOAD, which is the
  thing that was broken and that this corpus controls; pinning a flip would pin one judge sample.

- 415a112: omp judges in-process; no harness depends on another harness's CLI

  `claude -p` was never an acceptable judge for omp, and it was not acceptable for codex
  either. The backend hardcoded `judge_bin="${STANCE_JUDGE_BIN:-claude}"`, so every harness's
  stance guard required a third vendor's CLI installed, on PATH, and separately
  authenticated. When that OAuth lapsed on the author's host, every verdict on every harness
  failed open in silence — deployed, opted in, correctly scoped, judging nothing.

  **The judge seam is now explicit, and the procedure still has one home.** A host that holds a
  model runs the worker twice around a judgment it makes itself: once with `STANCE_EMIT_PAYLOAD`
  to collect the gated, layer-1-annotated payload and the rubric that scores it, then again with
  `STANCE_VERDICT_FILE` naming its answer. Everything either pass touches before the seam is
  read-only, so the counters, the hash and the verdict log see exactly one pass. The gating,
  extraction, deterministic pre-filter, evidence verification and block accounting stay in the
  worker; only the model call moves.

  **omp's shim takes that seam.** The emitted extension module resolves `modelRoles.advisor`
  (then `smol`, then `tiny`, then the live session model) through `ctx.modelRegistry`, gets auth
  from omp's own registry, and calls `completeSimple` — static-imported from `@oh-my-pi/pi-ai`,
  which omp's loader aliases to its own bundled build. Measured against `omp` v18.1.19: the real
  26.8 kB rubric judged in 1991 ms on a local model, and a live `mav` session blocked, re-opened
  the turn, and settled with a tripwire `claude` first on `PATH` never once invoked.

  The richer `judgment` module (`TextJudge`, `chatTextBackend`, `NoulQuestion`) exists in omp's
  source but is **not** in the bundled compat entrypoint the shipped binary carries; importing it
  silently kills the module load. `completeSimple` is what the binary exposes and what a judge
  needs.

  **The judge binary is now a projection fact, not a literal.** `harness-judge-bin` joins the
  closed `ProjectionFact` set; each adapter answers with its own name — claude `claude`, codex
  `codex`, omp the **empty string**, because it judges in-process and names no subprocess at all.
  An empty value is a real answer and the backend reads it as one, failing open rather than
  falling back to somebody else's CLI.

  **A gate holds the law.** `canon/harness-independence.test.ts` fails if any committed worker
  names another harness's home in executable shell, or if a cell template names a vendor CLI
  where a projection fact belongs. Both legs were convicted before admission: a
  `$HOME/.claude/...` line injected into a committed worker and a `:-claude}` default restored to
  the cell each produced exactly one finding, and removing them returned the gate to green.
  Comments are exempt — a rule that forbids naming `claude` in a sentence would delete the record
  of the repair along with the bug.

- Updated dependencies [b0bc847]
- Updated dependencies [e2b2263]
- Updated dependencies [415a112]
  - @cratylus/schema@0.2.0

## 0.1.3

### Patch Changes

- 985aa89: A check-in ends on the operator's action items, and `emission-definiens` covers
  both values that govern a reply

  The operator asked for two things: a tighter `formality` prose, and a closing tail
  listing THEIR action items. Those are two dimensions, not one.

  **`plain` keeps the register; `check-in` owns the tail.** What a reply must CONTAIN at
  the end is report structure, so it belongs to `autonomy/check-in` — whose σ\*
  predecessor, `⟨conclusion-first · owed ↦ recommendation-bearing-tail⟩`,
  under-specified exactly here. A recommendation is something the agent holds; what the
  operator needs is the list of decisions and acts that are theirs.

  **ρ GENERALIZES FROM ONE DIMENSION TO A SET OF VALUES.** `check-in`'s referent is a
  reply the operator reads, so the same ruling applies and it becomes prose. The class
  is renamed `formality-definiens` → `emission-definiens`, and membership is now per
  VALUE rather than per dimension: every `formality` member governs the reply, but
  `autonomy` is a set dimension whose siblings — `decision-authority`,
  `mission-command`, `human-on-the-loop` — govern what the agent DOES and stay σ\*. ρ is
  a fact about an artifact, and the artifact is a value.

  **TWO PHRASINGS WERE MEASURED AND REJECTED.** Trimming `plain` for concision dropped
  `never standing alone` and body fragmentation rose sharply — the prohibitions are the
  binding clauses, and the positive halves alone read as a preference. Then, because a
  mandated list hands out general license to use lists, stating the limit inside
  `check-in` as "the report's only bulleted or numbered list" cost the tail itself: a
  prohibition beside a requirement reads as list-aversion and the tail vanished from 3
  of 4 runs. The shipped split carves the single permitted list IN, positively, from
  `plain`, and leaves `check-in` to require the tail.

  **THE FIRST INSTRUMENT WAS WRONG, and the cells now say so.** It scored every
  markdown line matching a list OR HEADING marker, so a reply of long prose paragraphs
  under two section headings scored as fragmented. Direction held under both
  instruments and the effect was large, so the ρ ruling stands, but magnitudes recorded
  earlier are not comparable. Current instrument — body bullet/numbered lines only,
  with the mandated action-item tail excluded — measures 0.11 over five runs, three of
  them zero, tail present in 4 of 5.

  `targets/guardrail/stance-judge-prompt.md` moves because it quotes the `check-in`
  value verbatim; regenerated by `project:targets`, not hand-edited.

## 0.1.2

### Patch Changes

- 805d19b: ρ(`formality-definiens`) = human — a value that governs the operator's prose is written in it

  An operator reported that both agents' check-ins "obfuscate important information within
  high cog, high verbosity, fragmented prose." The cause was `formality: formal ⟨terse ·
dense · symbol-bearing⟩`, carried by mav since 2026-06-24 and by nico since. `expansive`
  was not the repair: it negates the glyphs and pays for it with `unhurried`, licensing the
  volume the register was meant to cut.

  **COMPREHENSION WAS NEVER THE GAP.** The first attempt minted `plain ⟨prose · economical ·
¬symbol-bearing⟩` and it barely moved: measured on `omp/18.1.17` / `claude-opus-5:high`,
  one probe, n=3, scoring the share of reply lines that are bullets, headings, or numbered
  items, the baseline was 0.69 and the new value scored 0.73. Loading the residue with the
  full clause set reached 0.45 at best and 0.81 at worst. Asked to quote its own `formality`
  value, the same session returned it byte-for-byte with every glyph intact — so the value
  was parsed, stored, recitable, and disobeyed. A declaration whose own surface contradicts
  its content does not bind emission, however well the model reads it.

  Relocation was tested too, and it is not the driver: the whole declaration loaded through
  omp's personality slot instead of `--append-system-prompt` scored 0.71 against 0.69 for
  the append carrier, inside the noise band.

  **THE RULING.** ρ binds on `readers(a)`. Every other dimension's definiens is read by the
  model about the model, but a `formality` value's referent IS the text the operator reads,
  so the register it must be written in is the register it describes. `llm-native` already
  said so — `register-resolution ∉ signifier-derivation`: register resolves from the reader
  of what a value GOVERNS, never inherited from the notation its siblings are signified in.
  `formality-definiens` is therefore split out of `dimension-definiens` as ρ=human, and the
  whole five-member repertoire — `casual`, `neutral`, `plain`, `formal`, `expansive` — is
  rewritten as prose. Shipped configuration measures 0.22 (n=4, range 0.17–0.27), with zero
  notation glyphs in the reply.

  **BOTH GATES NOW READ ρ INSTEAD OF ASSUMING IT.** AC-RESIDUE's governing invariant already
  reads "every deployed artifact THE MODEL READS is formal σ*, never human prose — under ρ",
  so it consults `RHO` rather than treating every dimension value as a σ* payload; the
  density gate's unclaimed-class assertion narrows to ρ=LLM, the exemption its own header
  already grants `readme` and `human-doc`. One table, two gates, no drift.

  **AND THE RULING BITES.** `conform` exempts ρ=human, so the declaration alone would have
  let a value regress to σ* silently. The new leg gates formality by AC-RESIDUE's own
  predicate INVERTED — every ρ=human dimension value must be inadmissible as σ*, proving it
  is prose. `registerOf` is the wrong instrument and was tried first: it witnesses the
  tutorial-gloss register (hedges, second person, first-person walkthrough), which is a
  defect signal rather than evidence of prose, and clean prose carries none of those markers.
  Verified non-vacuous by reverting `formal` to its σ\* form and watching the leg convict it.

  mav also regains `llm-native`, dropped in `f7cf5d58`. Its `¬human-prose` clause is guarded
  by `reader = LLM ⟨¬inferred⟩` and so never reaches an operator reply; excluding the
  principle on that basis read the clause outside its own guard.

- 805d19b: omp launcher resolves its own path through symlinks

  `omp-launch` computed `dirname "$0"` and passed `--config <that dir>/omp.yml`.
  Linked into a `PATH` dir - the one way an operator runs a persona by name - `$0`
  is the link, and omp refused to start: `Config overlay not found:
~/.local/bin/omp.yml`. The script now walks `readlink` to the real file before
  resolving its directory, with hops capped so a link cycle fails instead of
  hanging.

## 0.1.1

### Patch Changes

- ae56e1e: `introspect` enumerates its subject instead of recalling it, and may not infer absence

  Two defects found by running the skill on a host with no corpus on disk, where recall
  has nothing to fall back on.

  **It dropped 2 of 20 dimensions and reported a denominator it never counted.** The run
  enumerated 18, silently omitting `Prime Principle` — the first section, and `cratylism`
  itself — and `Learning`, then concluded "2 of 18 dimensions diverge". The cell invited
  it: `O` was written as an illustrative membership list closing in an ellipsis, which
  reads as the definition rather than as an example. `O` is now
  `enumerate(## sections @ A's live Target) ⟨READ · ¬ recalled⟩`, the cardinality `|O|` is
  a declared term carried into `report`, and `|{row(o)}| ≠ |O| ⇒ ⊥`. A self-audit that
  miscounts its own subject reports a clean bill over an unread remainder.

  **It reported a capability as overridden when it had merely not been invoked.** `memory`
  came back `harness-override` — "no persistent memory across sessions" — while the store
  sat readable on that host and had been round-tripped through it the same day. The cell
  now states `rt(o) ⊨ EXERCISED ⟨¬ inferred-from-absence⟩` and
  `¬ exercised(o) ⇒ why(o) = unobservable ∧ why(o) ≠ harness-override`. `unobservable` was
  already in the taxonomy for exactly this; nothing routed to it.

## 0.1.0

### Minor Changes

- 26f6fef: The corpus is published, because a projector with no installable corpus is not installable software.

  `@cratylus/canon` was `ignore`d in the changesets config and sat at `0.0.0` while its five siblings
  reached `0.1.1`. The consequence was not cosmetic: `@cratylus/forge` ships the `cratylus` bin but
  deliberately does not depend on a corpus — it receives one as data through `cratylus.config.ts` — so
  with canon unpublished there was **no way for anyone to install a working cratylus at all**.

  It also decides a design question in the open. A globally installed corpus does not resolve from a
  config outside any `node_modules` (`ERR_MODULE_NOT_FOUND`, measured), and ESLint's answer to that —
  "plugins and shareable configs must still be installed locally" — defeats the model this project is
  built on, where an agent is a being that exists out-of-band from any one repository. So the corpus
  becomes a dependency of the CLI: always resolvable, wherever the CLI is installed.

  **Depending on the corpus is not assuming it.** The dependency makes canon resolvable; the config
  still names it. `init` writes `extends: [canon]`, a replacement corpus is installed and named the
  same way, and the projector continues to hold no opinion of its own about what an agent is.

### Patch Changes

- Updated dependencies [3e9c103]
  - @cratylus/schema@0.1.2
