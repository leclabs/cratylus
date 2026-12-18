# @cratylus/runtime

## 0.23.0

### Minor Changes

- 5938271: The orientation states its principle, cratylism, with where its domain model lives, in its third line: `Its principle: cratylism, whose domain model is at https://github.com/leclabs/cratylus/tree/main/design/model/context-engineering.` The runtime exports that line as `PRINCIPLE`, in place of `THEORY`. The orientation's purpose, and the cratylus package's description, are the purpose as `design/model/purpose.md` holds it, ending "Every text an agent writes, for an agent or for the product owner, follows cratylism." The omp extension's comment on the orientation names its principle.

## 0.22.2

### Patch Changes

- 06116fd: The command's purpose, and the package's description, are the paragraph of the domain model's purpose, composed when built.

## 0.22.1

### Patch Changes

- 4c65b41: Each field of a rule, a ruleset, an agent and an entry names who reads it, and the command's purpose restates the domain model's: every text an agent reads, from cratylus or from the team, is context one agent writes for another, by Cratylic context design.
- 7ed1670: The orientation, the help's purpose line and the package description name the product owner in the third person, as the domain model's purpose does, so the text reads true to the agent reading it in its system prompt as well as to the product owner at the command line.

## 0.22.0

### Minor Changes

- 6d7c400: BREAKING: cratylus installs agents, rules and capabilities, and no skills. The seven skills (conceptualize, elicit, exemplify, formalize, materialize, probe and signify) are removed from the canon, the schema's `Skill`, `SkillExpression`, `SkillDeploy` and `CapabilityName`, forge's projection, and the runtime's skill-sourced capability configuration (`runtime.json`, `loadRuntimeConfig`). The principle and its moment are stated in the Cratylic context design rule.

  Install removes each skill an earlier installation placed, from the root it replaces and from the earlier deploy record, and names it as no longer installed: `skills: removed <name>, … , no longer installed` in its report.

  The Cratylic context design rule states its scope, every text an agent reads: a project's context file, an agent's profile, a rule, a dispatch's context and a concept record among them. The command's purpose reads "with its rules and capabilities".

## 0.21.0

### Minor Changes

- f678e1e: A user story names the concepts it replaces, the business analyst's decision: the tech lead's user story and the software engineer's task carry an optional `replaces`, each concept as `<context>/<concept>`, none of a replaced concept's meaning carried over, so its realization is deleted whole, its code, every test of it and their fixtures, and built anew from its examples; every other concept the story touches has its realization changed in place. The tech lead's task with no story carries none. The tech lead's memory is the domain model alone.

  `cratylus model check` fails for an example more than one acceptance test names, one failure naming the example and, as `tests`, every test naming it (`<path>:<line>`): an example binds exactly one acceptance test, which records its realization.

- 46e77f6: `cratylus model check` binds an example to its acceptance test in any language and test framework, and only to a test. A test file is one its language's convention names a test (`basket.test.ts`, `test_basket.py`, `basket_test.go`, `basket_spec.rb`, `BasketTest.java`, …) or a Gherkin `*.feature` file; a test is any whole string literal in it, outside comments, equal to `<context>/<concept>: <example name>` (whatever call, attribute or wrapper holds it; no framework is known), or a Gherkin `Scenario:` line. Comments are read out by the comment syntax of the file's language. A title quoted in prose (a changelog, the docs) or in a comment binds nothing; see `design/decisions/acceptance-tests-name-their-examples.md`.

## 0.20.1

### Patch Changes

- 1eb7696: Source comments, the projected omp session module's comments and the package READMEs state what holds now, its rationale included; version control keeps what changed.

## 0.20.0

### Minor Changes

- b023712: A capability's verb only reads and takes no arguments, which is all the two remaining capabilities use; the machinery for anything more is removed.

  - `@cratylus/runtime`: a verb's `effect` is `reads` alone (the `appends` effect is gone), and a verb's explanation is its `name`, `concept`, `purpose`, `when` and `effect`, with no `parameters` (`ParameterExplanation` and `ParameterSchema` are gone). The `./verb-flags` subpath is gone, and with it `Positional`, `Flags`, `Flag`, `ValueShape`, `valueFlag`, `switchFlag`, `spelled`, `Argv`, `readArgv`, `refused` and `nearest`; a verb's declaration is its purpose, beside the concept, when and effect it explains. Any token after a verb is refused by `verbOf`, in one line naming each token and the verb's `--help`; `--help`, `-h` and `--explain` are read as any token after the verb. A verb's help lists no arguments or flags.
  - `@cratylus/forge`: the omp extension's capability tools are all read-only (approval `read`); a tool takes a required `verb` of the capability's verbs, or nothing where the capability explains one verb alone, and a call runs `<bin> <capability> <verb>`.
  - `cratylus`: the README says a capability verb takes no arguments.

- 0df8f19: The domain model is plain files in `design/model/`, checked by the model check: `cratylus model check`, in omp the tool `model_check`. The command offers `install`, `uninstall` and exactly two capabilities, `model` and `versionSkew`; the runtime's `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` are `model` and `versionSkew`, and every capability tool only reads.

  - `@cratylus/runtime` exports from `.` the capabilities' explanations (`MODEL_CHECK`, `VERSION_SKEW`), `explain` and the command's self-description; `./runtime-config` holds the runtime configuration and the installation's root and scope. Its subpaths are `.`, `./main`, `./bin-name`, `./capability`, `./runtime-config` and `./package.json`.
  - A build projects the agents, skills and rules, and install places them, the extension and the installation record in the owned root, and nothing else.
  - The cratylus omp extension is emitted whenever the harness adapter has one (`HarnessAdapter.capabilitySurface`), and it alone carries the capabilities to the harness.

  BREAKING CHANGE: a script or import using a command, tool, export, subpath or installed file not listed above must drop it.

- 6af2a28: The model check binds an example only to a test that can run, and refuses records it used to pass over. A test title only in a `//` or `/* */` comment binds nothing and names nothing missing (comments are blanked by a small scanner that keeps string, template and regular-expression literals whole, so `'http://x'` survives). A `.md` file in `design/model` other than `purpose.md`, a `<context>/context.md` or a `<context>/<concept>.md` — another file at the root, any file in a nested directory, an extension not in lower case — fails as a misplaced record, naming the file. An example's lines must be Given lines, then When lines, then Then lines, each run optionally going on in `And` lines, and nothing else; otherwise it fails, naming the concept and the example.
- 42049b7: The model check: `cratylus model check` checks the domain model, plain files in `design/model` of the repository holding the working directory, and binds each of its examples to the acceptance test that names it. A concept record is `<context>/<concept>.md`, its `# term`, its correction and optionally `## Examples` of `### <name>` (or `### <name> (judged in review)`) over Given, When and Then lines; an acceptance test is an `it(`/`test(` whose title is exactly `<context>/<concept>: <example name>`. It prints its report as JSON on stdout, `{model, passed, failures, warnings}`, and exits 1 when anything fails: a malformed record or context, an example no acceptance test names and not judged in review, or an acceptance test naming an example the model does not have. Implementation leakage in a record and history recounted in its correction are warnings, never failures. With no `design/model` it refuses on stderr. `cratylus model --explain` explains it, and the omp extension offers it as the tool `model_check`.

  `@cratylus/runtime`: `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` gain `model`; `@cratylus/runtime` exports `MODEL_CHECK`. The orientation starts with the business analyst (`omp --agent business-analyst`), and its theory points at the domain model of cratylic context design. The repository's `pnpm check` ends with the model check.

- 5c312bd: The model check holds each concept record to its form and each example to its acceptance test, and nothing more: its report is `{ "model", "passed", "failures" }`, its word-list warnings gone. A record's failures speak of its Cratylic name and precising definition (`has no # Cratylic name`, `has no precising definition`). Its explanation says where each example lives, in its concept's record in `design/model/`, written as given–when–then, and how its acceptance test, in the project's own test framework, is titled, `<context>/<concept>: <example name>`, unless it is marked judged in review. The command's orientation states the domain model's purpose: a team of AI agents in industry roles, installed into the agent harness you already use, holding your meaning in a living domain model written by Cratylic context design and realizing it by behaviour-driven development; its theory points at the context-engineering context.
- c18354e: The command describes itself, and every omp session knows from its start what cratylus is for and how using it starts. `@cratylus/runtime` holds the one text, `ORIENTATION` (of `PURPOSE`, `START` and `THEORY`): what cratylus is for, that using it starts by launching the business analyst with `omp --agent business-analyst` and saying what you want, and that its theory is cratylic context design, whose domain model is in cratylus's repository at `design/model/cratylic-context-design`.

  `cratylus --help` opens with what the command is for. `cratylus` with no arguments prints the three-line orientation and a line naming `cratylus --help` for everything else, on stdout, exit 0 (it printed the help on stderr and exited 1). `cratylus --explain` prints `{name, purpose, orientation}` as JSON.

  The cratylus omp extension runs the reached command's `--explain` once at load and appends its orientation, verbatim, right after omp's own system prompt in every session, launched or not, main or dispatched; a command that cannot explain itself adds nothing. The READMEs name the business analyst, by its command, as the way in.

### Patch Changes

- 86b9f42: Canon's agents carry no `reconstitution` procedure or memory: the business analyst and the tech lead keep `source-of-truth` and `working` memory. The runtime's README describes the model check as holding the domain model to its acceptance tests.
- 23826e9: The READMEs document the domain model as plain files in `design/model`, one per concept, and the model check (`cratylus model check`, the tool `model_check`) that binds every example to its acceptance test.
- 53f1bba: nico's expertise is terminology work as cratylic context design practises it, finding each concept's Cratylic name, its correction beside it, in the bounded contexts it is given. The canon README names the discipline cratylic context design, and the package keywords say `cratylic-context-design`.
- 4958b21: The person cratylus serves is called the product owner everywhere, never the operator: in the elicit skill, the `install` help and refusals, the READMEs and the code's comments.

  **Breaking.** The canon's lifecycle moment `operator.consult.pre` is now `product-owner.consult.pre`, and `@cratylus/forge`'s exported omp bindings (`canonicalActToOmp`, `ompBindingOf`) know it only by the new name. A hook bound to `operator.consult.pre` must now name `product-owner.consult.pre`.

- a1abdda: The runtime's README and source comments speak the design's terms: the canon whose skills route to the runtime, where they said corpus, and a concept's term, where they said its anchor.

## 0.19.0

### Minor Changes

- 6af4f18: The concept journal closes its books as event sourcing does. `cratylus concepts close`, and the concept journal tool built from the capability's explanation, opens a new period with one opening entry per current version of each standing item, written at one moment past every entry the journal holds and in the order the readings list them: the project's purpose, each context with its `identity`, each live concept as a `define`, and each standing decision as a `decide`, accepted where it is accepted and with its governing kind where one is recorded. Each opening is an ordinary entry of its item's kind, superseding nothing and carrying `broughtForward`, the full sha of the commit at HEAD that holds the closed period; competing versions each open as an entry of their own, so they still compete. Retired concepts, superseded or deprecated decisions, acceptances, classifications, a cut's efficiency figures, and the cut or example files (`keeps`) a legacy decision's entry recorded stay in the closed period. The close then removes every other entry file, kept by version control at that commit, and prints the commit with how many openings it wrote and how many files it removed. Every reading reads the directory's entries and nothing else, so `state` and `design` answer the same after a close as before, and `decisions` gives each standing decision the same meaning and status, its `entry` renewed as its opening's id; `history`, `design --history` and `decisions --history` carry `booksClosed`, `{ "at", "by", "commit" }`, and mark each opening they list `broughtForward`. A context's identity is the `identity` its earliest entry carrying one carries, else its earliest entry's id, and a journal owns a delivered context whose identity is one of its contexts'. A line of work that branched before a close joins it as recorded: a version superseding versions the journal no longer holds competes with its item's opening, and an acceptance, deprecation or supersession naming a decision entry it no longer holds binds by the decision's name where one decision has it. A concept retired before a close returns by `define`. A close refuses, changing nothing, outside a repository or without a commit at HEAD, while `design/journal` differs from HEAD's tree in anything, an ignored file included, while it reads past entries of a newer runtime, when the journal holds no entry, and when it holds nothing but opening entries; where writing an opening or removing a file fails, it restores the journal from HEAD and removes the openings it wrote. The verb's explanation gains the effect `closes`, which the omp tool approves as a write.
- 23423e2: Version skew names the installation in use. The warning at every omp session start says whether the skewed installation is the user's or a project's, and its root, with the remedy for that scope: `cratylus install --harness omp --scope user` for the user's, `cratylus install --harness omp --scope project`, run in that project, for a project's. `versionSkew report` and the `version_skew` tool report `scope` beside the root. The scope is read from the installation's `installation.json`; a record without one is a user installation. Run inside a project with a project installation, the operator's own `cratylus` reads that installation, as omp does; `$CRATYLUS_INSTALLATION` still wins, and a `.cratylus/` tree without an installation record is never one.

## 0.18.0

### Minor Changes

- cf853ad: Each agent's text states what it is and does, once and positively; no instruction carries a countermeasure against a failure never seen in use.

  - Canon rewords the architect's role and the `reconstitution` procedure and memory, `source-of-truth`, `honesty`, `decisive`, `conceptual-elevation`, `layman`, `bottom-line-up-front` and `read-back` values. The architect drops its role and reconstitution notes, takes a new `rectify` note, and holds `decisive`, `conceptual-elevation` and `bottom-line-up-front` at their factors' default level rather than fixed.
  - Canon rewords the lead, reviewer, builder and check-writer roles, the `no-implementation`, `append-only`, `never-repairs`, `fixed-acceptance-criteria`, `input-untrusted` and `privacy` guardrails, the `orchestrator-workers` procedure and `management-by-exception` autonomy, each as what it does and who does what it leaves; the reviewer's description and held-out-examples notes, the lead's `ship-show-ask` note and the architect's `read-back` note say the same positively, and the lead drops its `decisive` note. No factor's default level is `fixed` any more, so no agent's text carries "(fixed)".
  - The concept journal presents `design` as the read that recovers the design at a session's start, with `state` as its short summary, and its record as beginning at the journal's start.
  - The persona Protocol is removed: canon no longer exports `personaProtocol`, `Agent` loses `persistence`, and an agent declaration no longer ends with a `## Protocol` section. Persona drift is judged by the operator in real use.
  - The omp extension no longer adds the session-start reconstitution note, the "Meaning: yours" note or "The records" note to a launched session's prompt; every turn still carries the assignment forms.

### Patch Changes

- a33be54: The concept journal is the only home of cratylus's conceptual model, and INTRODUCTION.md is its entry point. The five static root documents (canon, vision, model, engine and architecture) are deleted, and no README or source comment points at them any longer. The repository's `AGENTS.md` is now a plain hand-authored file that sends a session to INTRODUCTION.md and the concept journal; canon's `repo-preamble` rule cell, its projection to `AGENTS.md` and the byte-lock that held them equal are removed, so `project:targets` regenerates hook targets only. The ground-conformance gate, which read the model document, is removed, and the cratylism gate no longer looks for those document names.

## 0.17.0

### Minor Changes

- 0fb5973: The concept journal gives the design state alone (decision 0294). `cratylus concepts state` answers only `purpose` (and `competingPurposes` while they compete), the delivered `practice` apart, and per context its `name`, `subject`, `relation`, `competingDescriptions` only when any, `concepts`, each live concept as one line `"<name> ≜ <residue>"`, and `competing`, `[{ "name", "versions" }]`, each version such a line or `"<name> retired"`. It no longer carries the `reading` legend, decisions, `builtFrom`, reasons or recorded effort, and takes no `--history`.

  `concepts overview` is gone, with its prose account, and is refused as an unknown verb; read `state` instead. `concepts design` is unchanged: each context's live concepts with their wording and `builtFrom`, and with `--history` the retired concepts and reasons.

  Decisions record realization only. `concepts decide` takes no `--kind` and marks every new decision `"decisionKind": "realization"`; `concepts classify` is gone and refused as an unknown verb. Standing decisions are read with `concepts decisions` alone. `concepts leakage` inspects concept wordings, context descriptions and examples, never a decision, and takes no `--history`; `decide` never carries `warnings`.

  The effort recorded for past work (`efficiency`) is read with a context's own history: `concepts history --context <name>` without a concept carries it. Entries already recorded, decisions with a kind, classifications and efficiency entries, are still read as recorded; `decisions --history` keeps each decision's `kinds`.

  The journal's explanation and every verb's purpose speak of the design state: a session reads the design state of the delivered practice and of each context its work touches first, then the standing decisions its work needs.

  The capabilities speak of the concepts by their established names (decision 0296). `concepts state` and `concepts design` act on the `conceptual model` (no longer `conceptual design`), and the journal's summary, `when` and the `design` purpose say conceptual model; the version skew summary, and the help of `install`, `uninstall`, `project` and `deploy`, say agent harness. The `cratylus` and `@cratylus/runtime` READMEs follow: agent harness, agent definition, code review, version history, and `design/examples/<context>/<user-story>.md`. Every verb of every capability acts on a concept live in cratylus's own journal.

  The journal's explanation follows the restated concepts (decision 0296): `concepts leakage` and `concepts purpose` act on the `event-sourced conceptual model`, while the capability keeps its name, `concept journal`. The right side of `name ≜ …` is the concept's residue (decision 0302), what the concept means that its name, read in its bounded context, does not invoke and what the name invokes that the concept does not have: the journal's summary, the `state` and `leakage` purposes, the `--wording` description of `define` and `supersede`, the refusal of a missing `--wording` and both READMEs say so; the `--wording` flag and the `wording` field keep their names.

## 0.16.0

### Minor Changes

- f297ff5: The documents describe intent-based delegation. The repository's working conventions (`AGENTS.md`, the `repo-preamble` rule) follow Git flow's `dev`/`main` split, without release or hotfix branches: each change is made on a short-lived branch from `dev` and merged locally into `dev` once `pnpm check` passes on the merged result, and release, a pull request from `dev` into `main`, is the operator's. The runtime's README names its two capabilities, `concepts` and `versionSkew`; forge's README tells the omp extension's handover forms, warned when incomplete and never refused; the `cratylus` README's practice example is `intent-based-delegation`.
- 7fe2da4: The concept journal states and serves only the live workflow.

  `concepts decide` no longer takes `--cut`: a decision stands until a later decision supersedes it or a later `deprecate` entry deprecates it. `concepts leakage` reads every example file present, with or without `--history`.

  Entries already recorded are read as they were written: a decision whose entry names a cut is read by its own status alone, and the recorded `cut` is shown only with `--history`. The `efficiency` entries recorded for cuts are past effort, shown by `concepts state` only with `--history`; no verb writes them.

  Every verb's purpose, when and parameter text, and the `state` reading's legend, name the live workflow only.

- d0350f9: Cratylus keeps no record of the work. What is in flight and how it ended is seen in the project's version control and the lead's outcomes; what it cost is what the harness records and the outcome reports. The concept journal is the project's one record of its own, and it holds the design alone.

  Removed: the work package capability (`cratylus workPackage`, its verbs, its dependency graph, freeze, rounds, whole-check runs, integration and `record`) from `CAPABILITIES`, `RUNTIME_CAPABILITIES` and omp's offered tools, with nothing in its place, so the runtime's capabilities are `concepts` and `versionSkew`, and an installation upgraded from an earlier one no longer offers its tool; the harness-facing `cratylus lifecycle` command and `appendLifecycle`; the completion check (`cratylus completion-check`, its `post-commit` hook and `completionCheck`/`WATCHED`); the example substrate (`@cratylus/runtime/example-substrate`), which nothing live used; the `@dagrejs/graphlib` dependency; and the cut API the runtime barrel exported (`cutView`, `cutsInLedger`, `frozenCuts`, `foldCut`, `readCut` and their types). Nothing is migrated from the files the capability kept, and nothing reads them.

  The concept journal's views read only the journal and the example files. The overview no longer tells work in flight (`cutsInFlight` and its line are gone), `define`, `supersede` and `retire` no longer warn of a freeze, and a decision recorded about a cut is read by its own status alone. `concepts state` gives a context's recorded cut `efficiency` only with `--history`.

  The reconstitution procedure and the omp session-start and per-turn notes say a session sees the work in flight and how it ended in the project's version control and the lead's outcomes; the lead's outcome states its cost as the harness records it.

### Patch Changes

- 0611941: The delivered agents assume none of cratylus's own conventions (decisions 0267-0274). A task hands over a change: the builder's deliverable `pull-request` is now `change` (`change`, `tests`, `verified`), and the reviewer's review request takes `change` in place of `pullRequest`. How a change joins the project's shared work is the project's own convention: the `github-flow` procedure is deleted and the builder states no procedure; the lead's `merge` action is replaced by `integrate`, joining a change by the project's own convention once every check passes and any review due before it joins approves it. Review follows risk as Ship, Show or Ask: the lead's new `ship-show-ask` procedure says Ship joins a change with no review, Show joins it and has it reviewed afterwards, and Ask has it reviewed before it joins; the story states which its risk picks, and the lead picks by risk for a task with no story. There is no second reviewer. The reviewer reviews a change before or after it joins, and the story's `path` and `review` describe the plain or scaled-up path and Ship, Show or Ask. The operator's own review is a gate only on a change it has asked to review before it joins, which the sign-off and verdict glosses now say. The architect records a change's design with the change it belongs to. The runtime's README says history is held by review, never by refusal.

## 0.15.0

### Minor Changes

- feea599: The delivered practice is shown apart from a project's design (decision 0220). `concepts overview`, `state` and `design` list under `contexts` only the project's own bounded contexts, its design and its context map; each context the installation delivers (`cratylus:workflow`) is shown apart, under `practice: { about, contexts }`, labelled as the practice the project's agents work by and placed before `contexts` so a fresh session still reads it first. Its overview's account says it is not part of the project's design and tells its relation in its origin's context map, never the project's; in `state` it carries no empty `decisions` or `efficiency`. A journal holding the delivered context itself, by the entry that first recorded it, reads its own among its `contexts`, as part of its design, and shows no `practice`.

  Every view shows a decision by what it says first: `decisions` leads each with its `title`, its `id` and `entry` last as references; `state` lists them by `title`, `kind`, `id` and `entry`; `overview` gives open ones as `{ title, id }` and tells them as `“<title>” (decision <id>)`; and `leakage` names a decision's passage by its `title` as well as its context and id. The omp session-start note says the delivered workflow is shown apart from the project's design and never part of it.

## 0.14.0

### Minor Changes

- 3f13825: The concept journal warns, and never refuses, where a wording tells more than what holds now. A live concept's wording and a context's current subject and relation are warned where they cite a decision by its number (rule `cites a decision`), recount their history, what changed or what something used to be or no longer is (`recounts history`), or only extend the version they replace, keeping its wording whole and adding to it (`only extends the version it replaces`, the words being what was added). The warnings show in `concepts leakage` and in the answer of `concepts context`, `define` and `supersede`; a context's description is named as the passage `{ "kind": "context", "context", "field": "subject" | "relation" }`.

## 0.13.0

### Minor Changes

- 1c7c41d: The record's views show what stands, assayers' verdicts are recorded, and a development build says its commit (decision 0212).

  - **Deprecation.** `concepts deprecate <id> --reason` records that a standing decision no longer applies and has no replacement. `concepts decide --cut <name>` names the cut a decision is about; once the ledger records that cut integrated, the decision reads as deprecated with no entry. `decide --keeps <context>/<cut>` keeps that cut's example file standing past its integration.
  - **Views show what stands.** `concepts decisions` lists only standing decisions (open or accepted); `concepts state` lists them by entry, id, title and kind, their whole text being the decisions reading's; `concepts overview` tells only standing open ones; `concepts leakage` reads only standing decisions and the examples of cuts not integrated, or kept. `--history` on `decisions`, `state` and `leakage` adds every superseded and deprecated decision, each with what replaced it or why it no longer applies, and the examples that are history.
  - **Verdicts.** The omp extension now records an assayer's verdict, and a lead's report, when the deliverable comes back as text: whole JSON, or the last fenced JSON block after prose, and for a background item from its `.md` output when no `.json` one exists. Judged work shows approved or failing, not only returned.
  - **Build identity.** A `cratylus` run from the source tree it was built in reports its version with the commit it was built from as build metadata (`0.13.0+62c7b190`, `.modified` when built from uncommitted changes), in `cratylus --version` and so in `versionSkew report`; a release installed as a package reports its version alone.

- 747e8bc: A project's record states its purpose, read first, and the architect writes for the operator in plain words (decisions 0215, 0216).

  - **The project's purpose.** `cratylus concepts purpose --statement '…'` records what the project is for, in plain words; `--reason '…'` with a new statement changes it, superseding the current one, the way a context's description changes. `concepts overview` and `concepts state` show it first, as `purpose`, before any context (`null` until one is recorded); purposes recorded differently on two branches are listed under `competingPurposes` until a later one with a reason settles them.
  - **Plain words for the operator.** The architect's register is now `layman`: everything it writes for the operator, replies and documents alike, is in plain words for a layman, at the level of meaning. It explains in its own words rather than quoting the record, names a decision or concept by what it says and never by its number in the record, and leaves out history and mechanics unless asked.

- 17266c3: The record's default views show only what stands; history only with `--history` (decision "The record shows only what holds").

  - **`concepts state`** no longer lists retired concepts, the reason each live concept's version was written, or the effort of finished cuts (work complete or integrated) or of cuts the ledger does not record; its `efficiency` gives only the cuts the ledger records not yet finished. `--history` adds them all back.
  - **`concepts design`** no longer lists retired concepts or each live concept's `reason`, and takes `--history` to add them.
  - **`concepts decisions`** gives each standing decision with its governing `kind` only: `supersedes`, `supersededBy` and `kinds` (every kind recorded) are history, given with `--history`.
  - `overview`, `leakage`, `history` and the ledger's views are unchanged: `overview` already tells only live concepts, open decisions and cuts in flight, `leakage` already reads only what stands, `history` is history asked for, and every ledger view but `frozen` (cuts not integrated) answers about the one cut it is asked for.

- c1eb6c8: cratylus delivers its own workflow context to every project (decision 0207).

  The `cratylus` package's build projects the repository's `workflow` context from its concept journal — the current subject and relation and every live concept at its current meaning, with no history, decisions or retired concepts — with origin `cratylus` and the package's version. `install` and `deploy` place it read-only in the owned root as `delivered/cratylus/workflow.json`; upgrading replaces it and uninstalling removes it with the root.

  `@cratylus/runtime` exports `deliverContext({ from, context, origin, version })`, the projection. `cratylus concepts overview`, `state` and `design` show each delivered context of the installation the command reaches beside the project's own, as `cratylus:workflow`, carrying `delivered: { origin, version, context, identity }` and `readOnly: true`, unless the project's journal holds a context entry with that identity. Its history has no versions, only its current meaning; it has no decisions. Recording into it is refused as read-only and nothing is written; reading never creates the journal. `dispatchConcepts` called as a library sees delivered contexts only when handed them.

### Patch Changes

- 889c765: Work dispatched outside any cut is no longer recorded in the ledger as a cut (decision 0201, item 5).

  The ledger now records a harness lifecycle event (`dispatched`, `returned`, `verdict`, `reported`) only for a cut opened in it. A dispatch whose assignment names no opened cut, such as ordinary engineering under decision 0202, records nothing, and the dispatch goes ahead as before.

- 6a8425c: `cratylus concepts overview` gives each concept once, in its prose account.

  The overview no longer repeats every concept as a structured `concepts` list beside the account, which doubled its size: the overview of all of a project's contexts now fits in one read. Each context's overview keeps its `subject`, `relation`, `cycles`, `openDecisions` and `cutsInFlight`, and its `account` still tells each live concept, whole before its parts, with its current meaning and the concepts it is built from.

## 0.12.0

### Minor Changes

- e7367b6: The architect decides meaning only, and realization is the lead's (decision 0160).

  The architect agent no longer holds decisions on realization or check rulings: both are now "has no part". It still names a cut's scope and feature branch, but the lead checks the branch out. The architect accepts that a cut realized its meaning, and the lead merges it.

  The lead agent now decides realization, decisions on realization and check rulings. It checks out the cut's branch, owns the checks that bind the examples, makes and records every technical decision, settles the operator's open recommendations, and merges the cut once the architect has accepted it. It can also add entries to the concept journal, which is where it records its decisions.

  The `workPackage` capability's `frozen`, `open` and `freeze` verbs now explain the freeze this way: the illustrator writes a cut's examples before they are approved; from then until the cut is integrated, only the architect changes its examples and concepts, and only the lead and its check-writer write and change its checks.

- 881db80: A cut's phase reads `integrated` once its integration is recorded, whatever its work packages' statuses, which stay as recorded. Before, an integrated cut read `open`, `in flight` or `complete` from its packages alone. `workPackage state` answers `phase: 'integrated'`, `concepts overview` no longer lists an integrated cut among the cuts in flight, and the post-commit completion check stays silent for a `feat(cut:<name>): ` commit whose cut is integrated. No ledger entry is added or changed: every integration already recorded reads integrated.

  The concepts capability's `leakage` verb now serves the concept `concept journal` (decision 0158), and its explanation names that concept.

- 409c06f: The record gate is gone (decision 0153). `@cratylus/runtime` no longer has the `immutability-gate` script or module, and no hook or CI step refuses a change to existing records under `records/`, `design/journal/` or `design/ledger/`; history is controlled by pull-request review. The concept journal and the ledger stay append-only because their verbs only append.

## 0.11.0

### Minor Changes

- 4b34740: Add the `concepts` capability, the concept journal: `cratylus concepts` keeps each bounded context's concepts and decisions as an append-only journal in `design/journal` (one file per entry, merging across branches as the union of their files), appended through `context`, `define`, `supersede`, `retire`, `decide` and `accept`, and read through `state`, `design`, `history` and `decisions`. What merged branches recorded is kept, never chosen between: competing versions of a concept, and competing descriptions of a context (`competingDescriptions`), are reported until a later entry settles them; two decisions recorded under one id are both kept, each identified by its `entry`, which `accept` and `--supersedes` take where the id is shared; superseding a retired concept brings it back. The immutability gate now also refuses any edit, deletion, rename or type change under `design/journal`.
- 19e525c: A bounded context's subject and its place in the context map now change the way a concept does (decision 0056), with no new verb: a reason marks a change. `cratylus concepts context <context> --subject <s>` still records a new context, and refuses one already recorded, pointing to `--reason`; `cratylus concepts context <context> --reason <why>` with `--subject`, `--relation` or both records a new description of a recorded context that supersedes the current one (all of them while merged branches compete, which settles them), carrying over a field left out. A change never creates a context: a name the journal does not have is refused, and every refusal appends nothing. `cratylus concepts history --context <context>`, given no concept, prints the context's own history, `{ context, versions }`, every description in the order recorded with its reason and what it supersedes; `state` and `design` still show only the current description. The concept positional of `history` is now optional: its help prints `[concept]` and `--explain` gives it `required: false`.
- 96c2945: Install places everything under one owned root, `~/.cratylus/<harness>/` (decision 0108).
  For omp the root is an extension package (`agents/`, `skills/`, `extensions/cratylus.ts`,
  hook workers, and a `package.json` recording the cratylus version that projected it),
  linked into omp's plugin directory as `omp plugin link` would, so every project of the
  user is offered it and no host file is overwritten. Installing again replaces the root
  whole (upgrade); an earlier installation on omp's own surfaces, the event tap's skill
  included, is taken back by its deploy record, what it placed before it recorded digests
  included (decision 0114), save the `modelRoles` entries it seeded, which stay in the
  host's config as the host's own. `cratylus uninstall --harness omp [--home <dir>]`
  removes the root and every reference into it, found from where each points, so none is
  left dangling when the root or its record was edited or removed. Agent declarations name
  their own model role first, then their tier and effort (decision 0111), and are never
  rewritten with a model. Which model a tier or a persona's role runs on is the operator's
  choice and the host's own setting (decision 0112): install asks for each the host does
  not bind (or takes `--model-roles <role=model,…|default>`, keyed by tier or agent) and
  writes the answer into `~/.omp/agent/config.yml` as an ordinary `modelRoles` entry,
  recorded nowhere as cratylus's, so upgrade and uninstall keep it. A run that is neither
  told nor able to ask places everything else and names, as the next step, each tier the
  agents fall back to that the host does not bind. Whether omp's status line shows the session's agent, where the host hides it, is the
  operator's choice the same way (decision 0113): asked, or `--agent-status show|hide`,
  written as the host's own setting and never applied again. Install and upgrade leave a
  reference place the host has redirected or replaced, and say what to do. The new `versionSkew` capability
  (`version_skew` in omp) reports the projecting and the reached cratylus versions, and
  every omp session start warns when they differ, whichever is older, comparing the
  version the root records with the command's own `--version`; a command lacking a
  capability the installation expects is named in the warning, and the rest still load. `deploy --scope user` goes through the
  same owned root.
  A session started in an omp process that still runs an extension the installation has
  since replaced says so and asks for a restart; dispatch checks and ledger capture know a
  dispatch by its items, never by the name the harness gives its dispatch tool.
- a4fb154: Retire the event tap from what cratylus delivers (decision 0108). `cratylus eventTap` is gone and is refused as an unknown command; the runtime's capability keyspace (`CAPABILITIES`) and canon's `RUNTIME_CAPABILITIES` are `concepts` and `workPackage`, and both explain themselves. `@cratylus/runtime` no longer exports the `./events`, `./ports/event-tap` and `./capabilities/event-tap` subpaths, nor `EventName` and the `EventTapHost` port from its `.` barrel. The host runtime config reader carries only each capability's configuration: the lifecycle vocabulary (`events`) and the per-harness native names (`harnesses`), with `nativeEventsOf` and `nativeActsOf`, served only the tap and are removed. Canon no longer ships the `event-tap` skill or installs it as plumbing, so no projection carries its skill or `scripts/eventTap.mjs` shim, and forge's projection no longer warns about the tap on a harness without a tap strategy.
- 50f14f9: The concept journal and the work package ledger can now be read by a runtime older than the entries they hold. An entry of a kind the runtime does not know (one written by a newer runtime) is skipped instead of refusing the whole ledger. So is a journal entry of a known kind holding a value the runtime does not know: a newer decision status (`decide` with `status: deferred`), or a newer decision kind on `decide` or `classify` (`decisionKind: policy`). Every reading is worked out from the remaining entries as before: the journal's `concepts overview`, `state`, `design`, `history`, `decisions` and `leakage`, and the ledger's `workPackage state`, `inventory`, `assignment`, `levels`, `history` and `efficiency`. Its answer then also carries `uninterpreted`, with:

  - `kinds`: each skipped kind with how many entries of it were skipped;
  - `values`: present when an entry was skipped for a value; for each `<kind>.<field>`, every value not known with how many entries hold it;
  - `mayBeIncomplete: true`;
  - `reading`: a sentence saying how the reading was made.

  For example: `{ "kinds": { "annotation": 2, "decide": 1 }, "values": { "decide.status": { "deferred": 1 } }, "mayBeIncomplete": true, "reading": "…" }`. `concepts overview` also reads the ledger for the cuts in flight, so its report counts what it skipped in both. When the post-commit completion check warns that a cut is not complete, its warning also names each ledger kind it skipped.

  Appending still works on such a journal or ledger, and no existing entry is rewritten or removed. The new entry's id is minted after the last entry, whatever its kind. A ledger append is still refused when its transition is already recorded, even by an entry of an unknown kind. The work package capability's `record` reads and appends the journal the same way.

  A known journal entry the runtime cannot read is still refused, and the refusal names the entry's file and the fields that are wrong. One example is a `define` entry missing its `wording`. A file whose id doesn't match its name, or that names no kind, is still not an entry of the journal or ledger and is refused. A journal or ledger holding only what the runtime knows carries no `uninterpreted` report, and reading never appends.

  The concept journal's explanation now says only when to use it. How a reading treats entries it can't interpret is stated in the reading's own answer, in `uninterpreted.reading`.

  `@cratylus/runtime`: `cutView` also returns `readPast`, the ledger entries it skipped. `cutsInLedger` returns `{ cuts, readPast }` where it returned the list of cuts.

- 9f480ca: Add mechanically checked examples (execution, output assertion, fixed rubric), capability-protected freeze and held-out judgment.
- 9564ae9: Warn of implementation leakage in the concept journal: `cratylus concepts leakage [--context <name>]` reports, as `{ "warnings": [...] }`, each live concept's wording, decision not superseded and numbered example in `design/examples` that names code, files, commands, flags, identifiers, tools or libraries instead of what must hold. Each warning names its passage (a concept by context and name, a decision by context and id, an example by file and number), the narrowest words that leak and the rule they break. `define`, `supersede` and `decide` record exactly as before and, when what they recorded leaks, their printed entry also carries its `warnings`; the journal stores none, and nothing is refused for leakage. Detection is lexical, and a context's own concept names are never leakage. The runtime's `.` export now also carries `JOURNAL`, the concept journal's explanation.
- dd09a53: Leakage now warns only where realization replaces meaning (decision 0058). A decision states what it is about: `cratylus concepts decide` takes `--kind meaning` or `--kind realization`, and a decision recorded without it is inspected as stating meaning. A new appending verb, `cratylus concepts classify <id> --kind meaning|realization [--reason <why>]`, records the kind of a decision already recorded as an entry of its own, so the decision's record never changes; `<id>` is the decision's id, or its entry where two decisions share the id, and the latest kind recorded governs. A decision that already has a kind is classified again only with `--reason`; an unknown or ambiguous decision, an unknown kind and an empty reason are refused, and every refusal appends nothing. `decisions` and `state` report each decision's governing `kind` (`null` where none is recorded) and its `kinds`, every kind recorded in order, each with the `entry` that recorded it and its `reason` where one was given. `leakage`, and the warnings on `define`, `supersede` and `decide`, no longer inspect a decision whose kind is `realization`, and a context's own words now include each word its current subject names, so a tool the subject names is no leak as that plain word in that context's concepts, decisions and examples, and still is in any other; a command, a code span or a flag that holds the word is still warned, and a word joined to others in the subject (`omp's`, `--agent`, `vitest-based`) still names its bare word. Changing a context none of whose descriptions is current no longer fails with an uncaught error: a field left out is refused, naming the field to give.
- 9687df6: The runtime records what is frozen. A cut is frozen from its `workPackage open` until its new `workPackage integrate`. From its opening, for each of its contexts, it freezes its examples, its held-out example text `design/judgment/<context>/<cut>.md` and each concept its examples name, in its own context. The new `workPackage freeze --cut <cut> --check <path>` (a file, or a folder ending in `/`) freezes the checks it names, a held-out check under `design/judgment/<context>/<cut>/` only once a freeze names it. `workPackage frozen` answers every cut opened and not integrated, with its architects, examples, checks, concepts and unchecked examples.

  The agent making a capability call is named in `CRATYLUS_AGENT` (`ACTING_AGENT_ENV`, `actingAgent`). `integrate` records who made it. `workPackage state` tells whether the cut is integrated.

- 68d0bf5: Typed handoffs bound on omp. Each agent declaration carries its deliverable schema as omp's own `output` and its assignment schema under `assignment`; no declaration lists `tools`, and the body ends with the agent's per-turn persistence protocol. Every agent is offered every verb of every capability. Every turn carries the assignment form of each agent that takes a typed one, and on every `task` call, in any session, each such item is checked with the schema package's own `checkAssignment` against its fenced `assignment` block; a misfit is warned of, naming the agent and each missing or ill-typed field, and the dispatch goes ahead. A session launched with `--agent` as such an agent checks its first prompt the same way. The extension appends the harness's own events through `cratylus lifecycle`: `dispatched`, `returned` (with tokens when reported), `verdict` from an assayer's deliverable and `reported` from a lead's, each transition derived from the task call and item ids.

  Capability fidelity. `HarnessAdapter` gains `nativeCapabilities`. Projection chooses for each runtime capability the harness's own facility, else the extension tool, else prose generated from the capability's own explanation (staged as `capabilities/<capability>.md` and carried by every agent), and reports the form as `capabilities`. `@cratylus/runtime` exports `WORK_PACKAGE`, `explain` and `Explanation` for it.

  A builder's assignment `examples` may be empty: a package sharing outputs owns no example.

- f880363: The work package capability keeps a tracked, branch-versioned **ledger** in `design/ledger/` in place of the untracked log under the git common directory: one exclusively created JSON file per entry, named by a ULID, each carrying a transition id, and an entry whose transition is already recorded is refused with nothing written. The pre-commit immutability gate covers `design/ledger/` as it covers `design/journal/`.

  A cut is identified by its name alone, across contexts: `--cut <name>` reads every `design/examples/<context>/<name>.md`, examples are referenced as `<context>/<n>`, and a concept the cut's contexts share is given as `<context>/<name>`. `inventory` lists each example with its `ref` and context and each concept with its context; `assignment` gives the owned examples by `ref`.

  New verbs: `open --cut <name> --branch <branch> --architect <context>=<architect>` records the cut, refusing contexts held by different architects (one cut per context, joined by contracts) or a context left without an architect; `state` computes the cut's branch, contexts, architects, phase (`open`, `in flight`, `complete`), each work package's status (`submitted`, `dispatched`, `returned`, `approved` on two distinct assayers' passing verdicts, `failing`, `disputed`), the packages ready to dispatch and the lead's latest report. The agent-called `dispatch`, `finish` and `run` are removed: dispatches, returns, verdicts and reports reach the ledger only from the harness's own events, through the harness-facing command `cratylus lifecycle '<event-json>'`. `record` writes one `efficiency` entry per context of the cut.

  `cratylus completion-check`, run by this repository's `.husky/post-commit`, warns when a commit's subject opens `feat(cut:<name>): ` and the ledger does not show that cut complete, naming its phase and every work package not approved; it never refuses and never writes the ledger. `lifecycle` and `completion-check` are no capability and no agent tool, and no help lists them.

  `@cratylus/runtime` exports the ledger API (`cutView`, `cutsInLedger`, `foldCut`, `readCut`, `appendLifecycle`, `completionCheck`) for harness bindings and other packages.

- 20c9c98: Context overview. The concept journal gains the reading verb `overview` (`cratylus concepts overview [--context <name>]`, concept: context overview), which tells each bounded context whole and is computed from the journal and the ledger on every request, never stored. Each context answers `{context, subject, relation, concepts:[{name, meaning, builtFrom}], cycles, openDecisions:[{id, title}], cutsInFlight:[{cut, phase, branch}], account}`. Concepts come whole before parts: first those no other concept is built from, in recorded order, then breadth-first, each part right after the first shown concept built from it, ties in recorded order. Concepts reached only through a cycle follow in recorded order, and their cycle is named. Open decisions are the context's own. Cuts in flight are the ledger's cuts in phase `in flight` whose contexts include this one. `account` tells the same in plain prose for a reader of that context, in that order. The verb explains itself like the others, so the `concept_journal` tool offers it. The journal's own `when` and the `state` verb's `when` now say that a session reads each touched context's overview first at reconstitution, and then the detail it needs.

  The concept journal's interface now speaks in the design's own terms. Its summary opens with what an agent reaches for it to do: read a bounded context's current design, its overview first, then its decisions and each concept's history, and record changes to them. The overview explains the ledger as the record of the cuts and their work packages, and explains a cut as a change to the design built and judged as a whole. A decision is referred to by the entry the decisions reading lists for it, wherever an id is shared.

- 81758a4: Remove the legacy `design` capability (decision 0022): the concept journal is the only account of the design, so `cratylus design` is gone and the concept journal's `cratylus concepts` is where the design is read and recorded (`cratylus concepts design` for the current design). `cratylus design …` is now refused as an unknown command. The runtime's capability keyspace (`CAPABILITIES`) and canon's `RUNTIME_CAPABILITIES` are `eventTap` and `concepts`; a skill can no longer declare `runtime: { capability: 'design' }`. The `.` barrel of `@cratylus/runtime` no longer exports the `DesignHost`, `ConceptInput`, `ConceptChange` and `Invocation` port types, and what only the `design` capability reached — its reading of the record store across plan branches and worktrees, and its views — is removed.
- b9e0ce8: The concept journal explains itself (decision 0037): `cratylus concepts --explain` prints, as one JSON object, its name (`concept journal`), its purpose, when to reach for it and its verbs in order, and `cratylus concepts <verb> --explain` prints one verb: the concept of cratylus's own design it acts on, its purpose, when to reach for it, whether it `reads` or `appends`, and each parameter with its description, whether it is required, its JSON Schema, and `positional` for the word it acts on. The explanation, `--help` and the reading of a call share one declaration per verb, so `cratylus concepts --help` and `cratylus concepts <verb> --help` now also say when to reach for the capability and each verb, the concept a verb acts on and its effect, and describe its positional. The verbs' purposes and parameter descriptions are reworded in the journal's own terms; `concepts context` names its positional `<context>` and `concepts accept` `<id>`. What each verb appends, prints and refuses is unchanged. In `@cratylus/runtime`, a verb declares its `purpose` (was `summary`) and a positional `{ name, description }` (was a `<name>` string), a flag may declare `required`, `values` and `repeats`, and `VerbFlags` takes the verb type it holds.
- dd4690d: The freeze is a rule held by review and the record, never a gate (decision 0143). Removed: the `freeze-gate` command and its reference-transaction hook, the tracking of the files a frozen check uses (`uses` in `workPackage frozen`, and the refusal to widen a package's outputs onto them), the offline proof (`proveOffline`, `judgeBatch`) and the `agent-behavior` and `behavioral` example checks.

  Who makes an append to the record is the acting agent (`CRATYLUS_AGENT`), else git's `user.name` (`makerAt`). Every concept journal entry records it as `by`, and `workPackage integrate` records it as `agent`. A change to a frozen concept, or an integration, by anyone but the cut's architect is recorded with a warning naming the cut and its architect instead of being refused.

  These now warn instead of refusing (decision 0142(2)): a cut opened across contexts held by different architects; a work package whose outputs overlap another's, or that needs an output of a package it does not depend on (the package is recorded); and a `workPackage commit` outside the package's outputs or for a package no builder was dispatched for. The immutability gate still refuses a change to a recorded entry, now naming the harm and the way past.

  An example's mechanical check is optional: an example with none is valid, judged by reading, and `checkExample` answers `{ status: 'unchecked' }` for it.

  This repository tests only its own deterministic code (decision 0144): every suite that started omp, an agent or a model, and every recorded-run proof, is removed, and CI no longer installs omp.

- 28ac76d: The runtime ships a third capability, `workPackage`: `cratylus workPackage <verb> --cut <context>/<name>` slices a cut into work packages and hands them out. `submit` and `update` record a package's outputs, concepts, dependencies and needed outputs, refusing an output another package owns, a concept the cut's visible examples do not name, an unknown dependency and a needed output no dependency owns. `levels` computes the dependency graph's levels with `@dagrejs/graphlib` and names the packages of any cycle instead. `dispatch` hands out the lowest unfinished level a whole level at a time and refuses when nothing is ready, when a concept is unserved or when any example has no owner, naming it; `finish` marks a package finished. `inventory` and `assignment` give every visible example its one owner. `commit` reads a builder's paths literally, never as globs, commits them only when every file they would commit lies within its package's outputs, and keeps them in the package's `history`. `check` records a whole-check run as its own round and flags a round that resolves none of the previous run's failures; `run` records an agent run with its role and tokens; `efficiency` reads the figures, and `record` appends them to the concept journal. Each cut's log lives under the repository's git common directory, shared by its worktrees and never tracked.

  The capability explains itself as `work package` (`cratylus workPackage --explain`), so omp offers it as the tool `work_package` through the cratylus extension, its reading verbs alone to a read-only agent.

  The concept journal gains the entry kind `efficiency`, and `cratylus concepts state` gives each context an `efficiency` field: each of its cuts with the figures last recorded for it and when, explained in the `reading` legend.

  `@cratylus/canon`'s `RUNTIME_CAPABILITIES` gains `workPackage`.

## 0.10.0

### Minor Changes

- 7c7354d: A note taken up now ends resolved, and a note withdrawn with nothing carrying it ends retracted. `cratylus note resolve <title>` takes exactly one of `--concept <anchor>` or `--unit <u of plan p>` beside the author, reason and cause, and writes a whole new version of the note that keeps its fields and names its carrier by identity and domain, so a carrier renamed since still reads right. It refuses, writing nothing, with neither flag or both, a title no note holds, a diverged note (reconcile it first), an anchor that denotes no live concept and a name that denotes no live unit. A resolved note, like a retracted one, is no longer live, holds no title and blocks nothing, so resolving an owed ruling ends it, the unit it blocked returns to the frontier and a plan it blocked binds; a new note may take its title. The whole notebook neither lists nor counts a resolved note, and `note show <title>` prints it in full marked ` — resolved to concept <anchor>` or ` — resolved to unit <u of plan p>` by the carrier's current name. Resolving a note to a unit of a bound plan is written on that plan's line, as a note blocking it is. A note resolved differently on two merged branches is diverged, and `note reconcile` reaches it by its title: it takes `--concept` or `--unit` too, and needs one where the versions disagree on whether the note is resolved or on what carries it. The `note` skill gains the verb, and the `design` and `plan` skills end a note taken up by resolving it, with the design resolving the note to the concept that carries it, where each retracted it.

## 0.9.4

### Patch Changes

- 2d5649c: `plan bind` now moves the plan's records onto its line instead of copying them. The records of the plan, its units and the notes blocking either, which the checkout it runs in holds, are written into the line's worktree when the line lacks them and are no longer in the checkout or its index afterwards, where they used to stay as untracked files that a commit of `records/` would have put on the main line and the release of the closed plan would have met as untracked paths. A record the line holds already is taken off the checkout the same way when the two files are identical. A record the checkout's HEAD tracks stays in it, since a committed record is never removed, and nothing else is removed: a design record and a note naming no plan stay where they were written. A bind run from the line's own worktree moves nothing. `plan show` and `note show` print the same state from the main checkout as from the line's worktree, as before.
- eeb334b: `plan land` refuses, writing nothing, a commit its unit was not built apart for, while the unit's plan is bound: a commit the repository cannot resolve, a commit the main checkout's HEAD already contains (a unit built in the operator's checkout, on its branch or on one switched to there), a commit the plan's line already contains (a unit built in the line's own worktree), and a commit whose history does not run from the line (one sharing no history with it, or cut from the main checkout after it moved past the line). A commit made in another worktree on a branch off the line is recorded as before. The refusal says in the plan's words which holds for which unit and commit, and that nothing was written; it names no git command, branch or worktree path. `plan assay`, `plan whole` and `plan broke` are unchanged, and a land on a unit of a plan that is not bound refuses as before.
- f95d1f9: `cratylus eventTap uninstall` now puts a Claude Code host back as it was before `install`, removing what `install` placed and nothing the host placed, and says what it left. A `settings.json` that install created, and the directories it made to hold it (the `.claude` directory in the usual case), are removed once the tap's entries are gone and nothing else is in them; before, the file stayed holding `{}` and the directory stayed. A settings file that existed before install comes back byte for byte when the host has changed nothing in it since (an empty file comes back empty; the host's indent, line endings, spacing and one-line hooks are kept) where it used to be rewritten in two-space JSON; where the host has changed it, only the tap's entries are taken out.

  Where the host has since put something in a file or directory that install created, uninstall takes out only the tap's entries, keeps what the host put there, and names it: the result gains `left`, a list of `{ path, why }`, absent when nothing was left. The `EventTapHost` port's `remove` returns that list (`EventTapLeft[]`) where it returned nothing.

  Install and uninstall run as separate processes, so an install stamps `restore` on the tap's own hook entries: that it created the file and how many directories, or the text of the file it found. Uninstall reads it back. A second install over a first leaves the first's stamp as the record of what the host held.

## 0.9.3

### Patch Changes

- 0742c59: `cratylus eventTap install` no longer says Claude Code fires no native event for an act event when the host's claude stanza merely predates act bindings. On a stanza that carries no act bindings at all (one written by a deploy before `claude-act-natives`), an event with no native name is skipped, and refused when nothing else can be tapped, with a reason that says the stanza may lack its binding and names the commands that write it, `cratylus install --harness claude` or `cratylus deploy --harness claude`, besides the case that Claude Code has no native peer for it. A stanza that does carry act bindings, but not the requested event's, keeps the reason 'Claude Code fires no native event for it'. Exit codes and what is written are unchanged.
- 2a51381: `cratylus eventTap install` now taps Claude Code's act events. The claude stanza of the host runtime config carries each act's native binding beside its names, `harnesses.claude.acts`: `operator.consult.pre` is `PreToolUse` matching `AskUserQuestion`, and `subagent.dispatch.pre` is `PreToolUse` matching `Agent|SendMessage`, taken from the claude adapter as the projection binds them. Deploy emits them from a new optional `HarnessAdapter.nativeActs`. The runtime reads them with `nativeActsOf`, installs a matcher-narrowed `PreToolUse` entry for such an event, keeps foreign entries, and reads a capture back as the act it was. Before, the tap refused both events as ones Claude Code fires no event for. A stanza an earlier deploy wrote, names only, still reads, and its act events are skipped as before; deploy again to tap them.

## 0.9.2

### Patch Changes

- be25412: The package READMEs are rewritten for the author of a corpus or of a harness adapter, from the tree as it stands. Each says what its package is for and how its own surface is used, and links to `ARCHITECTURE.md` for what every package is for and to the `cratylus` README for what a consumer does. The forge README drops the install, launch, badge and uninstall detail the `cratylus` README holds and keeps the pipeline, the harness adapter port, the deploy placement table and the library surface. The schema README now spells a dimension's `repertoire` (its example said `kind`), names the `@cratylus/schema/hook` exports as they are, and covers the plugin declaration. The canon README no longer says canon takes `defineAgentPlugin` from forge, and describes the architect, planner, implementer, assayer and integrator agents as the generic holders of their roles and mav, nico and kino as personas over the architect role. No behaviour changes.

## 0.9.1

### Patch Changes

- f0b8693: A `design`, `note`, `plan` or `eventTap` verb no longer drops a word it does not take: a second positional where the verb declares one, any positional where it declares none, is refused before the verb acts, in one line naming the word, the verb's usage and its `--help`, together with any flag the verb does not take. Nothing is written.

## 0.9.0

### Minor Changes

- d969e08: Every capability and every verb answers `--help`, and a missing or unknown verb says what to do

  `cratylus <capability> --help` lists every verb the capability has, each with its summary. `cratylus <capability> <verb> --help` (or `-h`) documents the verb's positional and every flag it takes, each with its description and whether it takes a value. `cratylus <capability>` with no verb prints that help on stderr and exits 1; an unknown verb is one stderr line naming it, the verbs the capability has and `cratylus <capability> --help`, and exits 1. Help is never wrapped and holds no blank spacer line.

  The command surface is built on Commander in place of `cac`, one command per capability and one subcommand per verb, all of it rendered from the declarations put beside each verb: nothing is retyped. Commander does not parse a verb's flags. The tokens after the verb reach that verb's dispatcher exactly as given, so `readArgv` stays their one reader and every `verb flags` refusal is byte-identical. `--help` and `-h` ask for help only as a token of their own, never as the value of a flag that takes one: `note capture t --body -h` keeps `-h` as the body.

  `cac` is no longer a dependency of `@cratylus/runtime`; `commander` is.

- d041f73: `cratylus` is one program, and its help lists every command and every capability

  `cratylus --help` lists `init`, `add`, `compose`, `project`, `optimize`, `install`, `uninstall`, `deploy`, `explain` and `catalog` with `eventTap`, `design`, `plan` and `note`, each with a one-line summary, and `cratylus <command> --help` lists a command's flags with their defaults and choices. `cratylus` with no command prints that help on stderr and exits 1. `--version` and `-v` print the version of the `cratylus` package.

  A word the program does not know is refused on one stderr line, `cratylus <command>: <what went wrong>; <what to do>`, naming the word, the nearest match when one is close and the `--help` to read, with exit 1 and no stack trace: an unknown command (`cratylus frobnicate`), an unknown option (`install --harnes`, and `--versoin`, which used to exit 0 and print nothing), a value outside its choices, a missing required value, an argument too many. Under `deploy --check` a usage error exits with the check's no-verdict code, not drift. `deploy --kind`, `--scope` and `--harness` (and `--harness` of `project`, `install` and `uninstall`) are checked where they are parsed and name the allowed values, so `deploy --scope porject` no longer deploys to user scope; `optimize` requires `<source>` and `--plan` at parse time.

  A capability's failure carries the same prefix as every other command's: `cratylus plan assay: …`, where it was `cratylus: plan assay: …`. The program's own failure, which names no command, stays `cratylus: <message>`.

  A flag that would change nothing is refused on one line instead of being accepted and dropped: `deploy --scope project --home`, `deploy --from` with all three directory flags, a directory or `--assets` flag the chosen `--kind` never reads, and `--config`, `--verbose` and `--dry-run` with `--check`.

  A reader that closes the pipe ends any command quietly with its exit code: `cratylus project --verbose | head -1` no longer dies with an unhandled EPIPE.

  The refusal of a verb a capability does not declare has one home, `verbOf`, in the command line's wording: the verb, the capability's verbs and `cratylus <capability> --help`. Every dispatcher, `eventTap` included, throws that text when called as a library, byte for byte what the command line prints.

  The commands are documented once, in the `cratylus` README, and a test holds that reference to the help: it fails when a command or verb the help lists is missing, named twice, or named without being listed. `docs/cli/USAGE.md`, a proposal for the command surface, is deleted, so the `cratylus` README is the one reference. The forge README keeps the library material and links there; the canon README's consumer setup installs `cratylus` and imports `defineConfig` from it.

  `@cratylus/forge/cli` now exports `projectorCommands`, the projector's commands as Commander commands, in place of `runCli`; `@cratylus/runtime/main` exports `capabilityCommands` in place of `runCli`. `cac` and `picocolors` are no longer dependencies; `commander` is, of `cratylus` and `@cratylus/forge`.

- 15a0b3a: Every capability, verb and flag is declared with the words its help will print

  `@cratylus/runtime/capability` gains `CAPABILITY_SUMMARIES`, one line for each member of `CAPABILITIES`; a capability cannot be added without one. Each capability's `VERBS` maps a verb to `{ summary, positional, flags }`: a one-line summary, the positional the verb acts on (`<unit>`, `[title]`, or `null` for none), and the flags it takes, each `{ takes: 'value' | 'switch', description }` with a one-line description. Flags shared across verbs (`--author`, `--reason`, `--cause`, `--plan`, a note's or concept's fields) are described once where they are declared. A flag taken without a description, or a verb without a summary or a positional, does not compile.

  **Breaking for `@cratylus/runtime/verb-flags`.** `Flags` maps each flag to a `Flag` (`{ takes, description }`) instead of to `'value' | 'switch'`, and `VerbFlags` maps each verb to a `Verb` (`{ summary, positional, flags }`) instead of to its `Flags`. `readArgv`, `refused` and `nearest` take the `Verb` rather than its `Flags`. `Flag`, `Verb`, `valueFlag` and `switchFlag` are new. What they read and refuse is unchanged: every refusal text is byte-identical.

## 0.8.1

### Patch Changes

- a0e28a8: The loop's texts say each unit is built in its own isolated worktree off the plan's line and never on main, and no longer teach the mechanics: branch names, worktree paths and git pipelines are dropped, and `lacks` and `gather` are stated as the outcomes they check and bring about. The runtime's refusal of a bound plan whose line has no worktree says what is missing and no longer hands the reader a branch name, a path and a `git worktree add` command.

## 0.8.0

### Minor Changes

- f4227d8: `plan bind` now cuts the plan's line — the branch `plan/<plan>` from the HEAD of the checkout it runs in, in a worktree named after the main one, or the worktree that already holds that branch — copies into it every record of the plan and its units that the checkout holds and the line lacks, and writes the bind there. From then on every record written about a bound plan is written on its line from any checkout: each plan verb on the plan or one of its units, and each note write whose blocks name the plan or one of its units before or after it. Each such output ends by naming the branch and the worktree it wrote to. A write about a bound plan refuses, writing nothing, when no worktree holds its line — the branch kept without its worktree, or no branch at all, as when it was merged early, deleted, or bound before lines existed — and names the `git worktree add` that restores or cuts it. `plan show` and `note show` read the union of the checkout's records and every line's, so they print the same from the main checkout, the line and a branch cut from it; their header names the first line's commit. Design writes, writes about a plan that is not bound and notes naming no bound plan are written where they run, as before. No verb and no flag is added.

## 0.7.0

### Minor Changes

- 5635979: A unit carries a ledger of what happens to it while it is worked. Four new `plan` verbs write it: `land` (the commit that holds its work), `assay` (a verdict, `achieved` or `not-achieved` with what was missing, on a commit), `whole` (the line's commit holding the unit) and `broke` (the check that failed). An event is admitted only while the unit's plan is bound and the unit is in flight, and is refused on a proposed or closed plan and on a unit not yet started or already done. `plan show <unit> --plan <p>` prints the ledger, each unit's line in `plan show` carries its latest event, and an event's own output prints the unit's line and its ledger and none of its spec. Revise, advance and reconcile carry the ledger over; a unit written before this change reads as an empty ledger.

## 0.6.0

### Minor Changes

- 759518b: The event tap no longer pretends to attach to omp.

  `@cratylus/runtime`: `cratylus eventTap <verb>` now resolves which harness invoked it and refuses when that harness has no tap strategy. Only Claude Code has one today, so from an omp session every verb exits non-zero, names omp and Claude Code, and writes nothing. Before, `install` wrote `<cwd>/.claude/settings.json`, a file omp never reads, and `status` reported `attached: true` for a tap that captured nothing. The harness is read from the invoking environment, not the host config: the config holds one stanza per deployed harness, so on a host with both it cannot say which is calling. omp exports `OMPCODE` and also Claude Code's `CLAUDECODE`, so omp is tested first. A caller whose environment names no harness still gets Claude Code, as before. New exports from `@cratylus/runtime/capabilities/event-tap`: `EVENT_TAP_HARNESSES`, `hasEventTapStrategy`, `invokingHarness`; `EventTapDispatchOpts` gains `harness` and `env`.

  `@cratylus/forge`: `project` warns once when a corpus declares the `eventTap` capability and the target harness has no tap strategy, naming the skill, the capability and the harness and saying no events are captured there. The skill and its shim still ship as a declaration.

  `eventTap install` on Claude Code no longer drops events silently. The result's `events` lists only the events actually tapped, and any requested event Claude Code fires no native event for appears under `skipped`, each with its reason, and draws a stderr warning naming the event and Claude Code. When none of the requested events can be tapped, `install` refuses and writes nothing, instead of registering an empty hook block. `EventTapHostClaude.install` now returns the `EventTapInstall` report; `EventTapDispatchOpts` gains `warn`.

## 0.5.0

### Minor Changes

- 67b10c4: Drift and suspicion say what moved

  A drifted or suspect unit now names how its concept moved: withdrawn, diverged,
  or amended, and for an amendment which of anchor, gloss and factors differ
  between the pinned version and the one head, factors named as those added and
  those removed — `leaf amended in gloss and factors (added c1)` — or that none
  differ, `leaf amended, nothing differs`. Suspicion carries the same detail for
  each concept beneath: `beneath leaf, base amended in gloss since pinned`. The
  lines state facts about the design and never spell a response to them.

## 0.4.0

### Minor Changes

- eff81ef: The runtime ships four capabilities, built in, and nothing else

  `eventTap`, `design`, `plan` and `note` are the capabilities, each a module of the runtime and known when it is built. The runtime routes exactly these four, each to its own verb surface; nothing is discovered, registered or loaded, and nothing is scoped to a session. `memory` and `heartbeat` are no longer commands: `cratylus` hands any first word that is not one of the four to the projector. Every refusal the event tap raises now opens with `eventTap:` (`eventTap install:` and the like) rather than `event-tap:`.

  **Breaking for `@cratylus/runtime`.** The subpaths `./loader`, `./dispatch` and `./ports/memory` are removed, and with them `RuntimeHost`, `bootstrap`, `discoverConfigured`, `dispatch`, `parseArgs`, `verbsOf`, `MemoryStrategy`, `RuntimePlugin` and `defineRuntimePlugin`; the `heartbeat` port and capability are removed; `capabilities/event-tap` no longer exports `runtimePlugin`. `CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, and `SESSION_SCOPED` is removed. `runCli(argv)` takes no options. `RuntimeConfig` loses the provider keys `capabilities` and `resolveFrom`: a host config is live when it carries `events`, `harnesses` or `configuration`, and the provider keys in an existing `~/.cratylus.json` are ignored.

  **Breaking for `@cratylus/forge`.** `emitRuntimeConfig` and `runtimeConfigDocument` no longer take, write or carry over `capabilities` and `resolveFrom`, and `EmittedRuntimeConfig` loses both; a deploy drops them from an existing host config. `ResolvedSkill` loses `toolSection` and `skillDescription`; every projected skill's front-matter carries its `description`, and claude's carries its `trigger`. Projected SKILL.md bytes are unchanged.

  **Breaking for `@cratylus/schema`.** `SkillDeploy.deployAs` is removed.

  **Breaking for `@cratylus/canon`.** `RUNTIME_CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, so a cell naming `heartbeat` no longer compiles.

- 407ab9b: An unknown flag on `eventTap` is refused, and nothing is written

  Each `eventTap` verb declares, beside the verb, the flags it takes: `install`
  takes `--events`, `--sink` and `--settings`; `uninstall`, `read` and `status`
  take `--settings`. A flag the verb does not take used to be dropped without a
  word, so `eventTap install --evnets turn.end` failed only on the missing
  `--events`, and `eventTap status --sink x` ran as if the flag were not there.
  Each such flag, and a single-dash token such as `-x`, is now refused through
  `@cratylus/runtime/verb-flags` before the verb acts: before the host config is
  read, and before any settings file or sink is touched, so the call exits `1`
  whether or not the host is configured. The refusal names every such flag as
  given, the verb's nearest flag to each when one is close, and every flag the
  verb takes.

  `eventTap` now reads `--flag=value` as `--flag value`, as `design`, `plan` and
  `note` do: `install --events=turn.end` used to fail for want of `--events`, and
  now installs. An undeclared `--evnets=turn.end` is refused as `--evnets`.

- 7a75e6d: A flag that takes no value never takes the next token

  Each verb of `design`, `plan`, `note` and `eventTap` now declares, beside the
  verb, whether each flag it takes takes a value, and one reader in
  `@cratylus/runtime/verb-flags` reads every verb's arguments against that
  declaration. A flag that takes a value is given as `--flag value` or
  `--flag=value`, and takes the next token unless it begins with `--`. A flag
  that takes none, `plan`'s `--repin`, is given alone and never takes the next
  token: `plan revise u --plan p --repin -x …` used to read `-x` as `--repin`'s
  value and write, and now refuses `-x` and writes nothing. `--repin=x` is refused
  rather than having its value dropped.

  `@cratylus/runtime/verb-flags` carries `VerbFlags`, in which each verb maps each
  flag it takes to `'value'` or `'switch'`, the per-verb `Flags`, the reader
  `readArgv` and the `Argv` it returns, and `refused` and `nearest`, which take a
  verb's `Flags`.

- 85df8f7: The host runtime config keeps one stanza of native event names per harness

  `~/.cratylus.json` (or `$AGENT_RUNTIME_CONFIG`) held one flat map of native event names, so the last deploy won: deploying for Claude and then for omp left Claude reading omp's names. Native names now live in one stanza per harness, `harnesses.<harness>.native`. A deploy writes the corpus's parts (`events.vocabulary`, `configuration`) and its own harness's stanza, and leaves every other harness's stanza as it found it. The deploy log names the stanza it wrote.

  `@cratylus/runtime`: `nativeEventsOf(config, harness)` is the one reader of native names. It returns that harness's stanza, or throws a refusal naming `cratylus install --harness <harness>` and `cratylus deploy --harness <harness>`. `RuntimeConfig` gains `harnesses`, and `RuntimeEvents` loses `native`. `cratylus eventTap` asks for `claude`'s names through it.

  `@cratylus/forge`: `emitRuntimeConfig` and `runtimeConfigDocument` take the harness's name (`harness`, the adapter's `name`) with its `nativeEvents`, and the result carries the `stanza` written. `EmittedEvents` loses `native`, and `EmittedRuntimeConfig` gains `harnesses`.

  **Breaking.** The old flat shape is not read. On a host deployed before this change, `cratylus eventTap` refuses until you run `cratylus install --harness claude` or `cratylus deploy --harness claude` once.

- 0a0af25: An unknown flag on `design`, `plan` or `note` is refused, and nothing is written

  Each verb of the three domain capabilities declares, beside the verb, the flags
  it takes. A flag the verb does not take used to be dropped without a word, and a
  single-dash token such as `-x` was read as a name; each is now refused before
  the verb acts, so nothing is written, and the call exits `1`. One refusal names
  every such flag as given, the verb's nearest flag to each when one is close
  (`--glose` and `-gloss` suggest `--gloss`), and every flag the verb takes, and
  asks for the call to be corrected and run again. `--name`, `--state` and
  `--repin` on `plan add`, and `--state` on `plan revise`, are refused the same
  way, as flags those verbs do not take.

  The refusal has one home, the new subpath `@cratylus/runtime/verb-flags`, which
  every capability's verbs read their arguments through.

## 0.3.0

### Minor Changes

- b34b1c5: Session scope belongs to the capability, not to every runtime shim

  `@cratylus/runtime/capability` declares every capability once with whether its
  state belongs to one agent session (`SESSION_SCOPED`); `CAPABILITIES` is derived
  from it. Only `memory` is session-scoped today. A projected shim bridges or
  demands a session id only for a session-scoped capability, so the `design`,
  `plan` and `note` shims now forward from any harness, omp included, with no
  session id. Every generated shim carries a signature line,
  `// cratylus-shim: <capability>`, and the omp launcher states a route only for a
  script that carries it. `omp-agent` now inlines no skills under `--no-skills`
  and warns once when a `--skills` filter is passed.

- fcf5db6: The runtime gains the design domain: the concept lattice computed from the design records

  `@cratylus/runtime` holds each concept as an entity of the record store's `design` domain, whose
  payload is its anchor, gloss and factors, with factors stored by entity so that relabelling an
  anchor never breaks a reference. Concepts are named by anchor at the domain's boundary, and no
  caller ever names a record. An anchor is held by the live concept carrying it, by a withdrawn
  concept that keeps it, and by a diverged concept for every anchor its heads carry. Where a merge
  leaves an anchor held by more than one concept, each holder's identity is shown and accepted beside
  the anchor, as a separate field no anchor can ever spell, and only there. The domain defines a
  concept, amends it (a new version of the same concept over every current head, which reinstates a
  withdrawn concept), retracts it, and reconciles a diverged concept over every head. Amending or
  retracting a diverged concept refuses and names reconciliation. Heads that carry the same payload
  have converged and read as one.

  A write refuses an empty anchor, gloss or reason, a factor named twice, and a factor it newly adds
  on a diverged concept (reconcile that concept first). It also refuses to introduce a violation of
  the design's relational laws: an anchor held by two concepts, a factor cycle, or a factor on a
  withdrawn concept, which covers retracting a concept others factor on. A violation counts as
  introduced when its concepts were not already bound together in a standing violation of the same
  law. A write that shrinks a violation or leaves it standing is allowed, so a merge's incoherence
  can be repaired one write at a time. The domain's reads compute, at the moment of the read, every
  live concept, divergence, and incoherence. They also answer the `design` skill's `closure` and
  `blast`, and give a concept's history with reasons. The module is internal: the `design`
  capability composes it.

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

- 6f18d1c: The runtime gains the notebook: notes held as records, folded at read time

  A note is an entity in the record store's `notebook` domain. Its payload is its title, kind, topic,
  body and the plans or units it blocks. Its title is its name, and its identity is the store's
  minted one, never a sequence number. One live note per title: a live note holds its title, a
  diverged note holds every title its heads carry, and a withdrawn note holds none. One title held
  by two notes is incoherence, which only a merge produces, and `notebook` reports it. `capture`,
  `revise` and `reconcile` refuse only a write that introduces a duplicate, meaning one whose notes
  were not already bound together in a standing duplicate. A write that shrinks a duplicate or
  leaves it standing proceeds, so a merge-produced collision can be repaired one retitle at a time.
  Anyone may capture, revise, retract or reconcile a note. `capture` has no admission bar and refuses
  only a malformed shape (a field missing or of the wrong type) or an introduced duplicate. It never
  judges content. `revise` writes a whole-state version over every head of the note, and `retract`
  writes a retraction that becomes its head. Heads that carry the same payload have converged and
  read as one live note. `notebook` computes the live notes, reports every diverged note with all its
  heads without ever picking one, and reports duplicate titles. `revise` and `retract` refuse a
  diverged note and point to `reconcile`, which writes one whole-state version superseding every
  head. A note's kind is a label the runtime never interprets. `owedRulings` names each plan or unit
  that a live note blocks, or that any head of a diverged note blocks, together with the notes
  blocking it. The module is internal and is exported through neither the `.` barrel nor a subpath.

- c5bc3d9: The runtime gains the pin: a unit's reference to the concept version it realizes

  `take` pins a concept only when the concept and its whole closure are settled and live. It holds
  a head of the concept, a version, together with a head of every other concept in the closure at
  that moment; heads carrying one payload have converged and read as one settled head. It refuses
  when the concept or any concept in its closure is unknown, diverged or withdrawn, since there is
  then no single version to pin. `drifted` reads a pin whose version is no longer the concept's
  only settled head: the concept was amended, withdrawn or has diverged, even when the pinned
  version is still one of its heads. A concept whose converged heads include the pinned version has
  not drifted. A pin that has not drifted is `suspect` when any other concept in the closure has
  diverged, been withdrawn or gained a newer version since the pin was taken, so the two readings
  are disjoint. Both are
  computed from the design domain's fold at the moment of the read. The caller supplies the closure
  through a port, so the pin imports nothing from the design domain. The pin is internal to the
  runtime and is exported through neither the `.` barrel nor a subpath.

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

- eeab4cc: The runtime gains the plan as an entity over the record store

  A plan's records hold its name, the set of concepts it realizes and its lifecycle state. Propose
  writes its first version; revise, bind and close supersede every head of it. Revise may change its
  name or its concepts, never its state; bind and close move it forward along its lifecycle. The
  final state is final: a closed plan is never revised, keeps its name, and stays readable in the
  fold, and a diverged plan with a closed head reconciles to closed only. A plan's concepts form a
  set, and a duplicate is refused.

  Two laws bind plans together: one live plan per name, and at most one plan bound — binding a plan
  returns whichever plan was bound to the first state. A merge can still break either; each such
  incoherence is reported. Every write passes one gate, which refuses it only when it introduces a
  violation — one whose plans were not already bound together in a standing violation of the same
  law — so a write that shrinks a violation or leaves it standing is allowed, and every incoherence
  can be repaired one write at a time. An owed ruling naming a plan blocks binding it. A plan whose
  heads carry more than one payload has diverged: it refuses revise, bind and close and is settled by
  reconcile, one version superseding every head; heads carrying one payload have converged, and the
  next write names them all. The lifecycle's states are received as a parameter (the states in order,
  the one at most one plan holds, the final one), never spelled in the runtime. The module is
  internal and not yet exported.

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

- 0dcbc9a: The runtime gains the unit: one unit of work in a plan, as records in the `unit` domain

  A unit's payload is its plan, its full spec (name, intent, static inputs, deps, outputs, acceptance
  criteria), its lifecycle state and its pin. The concept a unit realizes is the one its pin names,
  held once, so the two can never disagree. Add writes its first version in the lifecycle's first
  state, revise supersedes its spec and pin, advance moves it exactly one step forward and refuses any
  other move, retract withdraws it, and reconcile writes one version over every head of a diverged
  unit. An ordinary write on a diverged unit refuses and points to reconcile; a unit whose heads
  converged on one payload reads settled, and a write names every head.

  The unit laws: one live unit per name within its plan, dependencies acyclic and naming live units
  of the same plan, and a plan that is not withdrawn. A write is refused only when it would introduce
  a violation, one whose units no standing violation of the same law already binds together, so
  incoherence, like divergence, arises only from merges, the owner keeps working while one stands,
  and a write that shrinks it (fewer namesakes, a shorter cycle) is allowed, so every incoherence is
  repaired one write at a time. Incoherence is reported: a dep on a withdrawn unit, a
  unit of a withdrawn plan, a dep cycle, one name on two live units of a plan. A withdrawn concept is
  not incoherence; it drifts the pins naming it.

  Readiness is computed at the read and never written into a record: a unit is ready when it has not
  started, every dep has reached the state that satisfies a dependency or moved past it, and no owed
  ruling names it or its plan. The frontier (ready and in-flight units) and the waves are computed the
  same way. The unit lifecycle vocabulary, plan liveness and the entities owed rulings name are
  received as parameters; the runtime spells no lifecycle state.

- 235f77d: The runtime gains the view: each domain's current state rendered for its reader in three layers

  `@cratylus/runtime` renders the design, a plan and the notebook, each through one function
  (`designView`, `planView`, `notebookView`). The first line names the commit the state was computed
  at, with counts. Then comes everything to resolve before the rest is trusted: divergence and
  incoherence in every domain, drifted and suspect units and owed rulings in a plan, owed rulings in
  the notebook. Incoherence has four kinds, each naming what it involves: a reference to a withdrawn
  entity, a cycle, one name on two or more live entities, and more than one plan in the state that
  admits one. Last comes the whole domain, one line for every live item, including one the structure
  cannot yet place, which prints with the reason. The view orders the lattice root to primitive from
  the factors it is given: the roots are the concepts nothing live factors on, and a concept in or
  beneath a factor cycle prints after the lattice, naming the concepts above it. Each concept shows
  every plan standing on it with that plan's state. A plan is its whole state (its name, the concepts
  it realizes and its lifecycle state), and when a merge leaves more than one plan in the state
  admitting one, the view shows each of them with its own units. A plan's units print in wave order
  with the frontier marked on their lines, each naming its concept; a unit given no wave prints after
  the waves with the deps that hold it. Notes group by kind, then topic, one line per note led by its
  title, which is its name; the view never interprets a kind.

  Every item and every reference arrives by name. A name is held by every live entity carrying it,
  by a withdrawn entity keeping it, and by a diverged entity for every name its heads carry. Where a
  merge left a name held by more than one entity, the name arrives with the entity's identity, and the
  view prints that identity beside the name everywhere the name prints and never otherwise; the
  incoherence line lists each holder with how it holds the name (live, withdrawn or diverged). Naming
  an item drills into it in full, or into every version of it when it is diverged, matching a diverged
  item by any of its names; a bare shared name drills into each item carrying it, and a withdrawn
  holder drills to its last version, marked withdrawn, so no printed identity is a dead end. The
  view receives states, kinds, waves, frontier, drift and suspicion already computed, and spells no
  lifecycle state or note kind. It is internal: exported through neither the `.` barrel nor a subpath.

### Patch Changes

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

## 0.2.0

### Minor Changes

- 3e9c103: The command ships from one package, and `forge` becomes a library.

  **Breaking, and marked `minor` deliberately.** Pre-1.0, a `minor` bump IS the breaking signal —
  changesets reads `major` on a `0.x` package as a jump to `1.0.0`, which would claim a stability this
  project has not earned while every sibling is still `0.x`.

  **`cratylus` is the package a consumer installs.** It was `@cratylus/invoke`, which
  ARCHITECTURE already described as the composition root; it now carries the build-time entry beside
  the run-time one rather than a third package appearing. **One command.** `cratylus-run` is gone: a second bin existed only because the two surfaces lived
  in two packages and each built its own `cac`. Capability verbs (`cratylus memory encode`) route to
  the runtime, everything else to the projector. The "two DAGs" the split defended are a fact about
  IMPORTS, and imports are what the bundler and the package manager already handle.

  `@cratylus/runtime` renames `runMain` to `runCli` and `RUNTIME_BIN` to `CLI_BIN` — there is one
  command, so the name that said otherwise was a lie. `CLI_BIN` lives in the runtime because it is the
  contract leaf: it depends on nothing, so every package imports the name without inverting an edge.
  The host runtime config follows it to `~/.cratylus.json`.

  It also gains a library face: `import { defineConfig } from 'cratylus'`. A consumer never reaches
  into `@cratylus/forge/config`, so the internal package split stays ours to change.

  **`@cratylus/forge` no longer declares a `bin`** — breaking for anyone invoking it as a program
  rather than importing it. Two manifests declaring one bin name is an install conflict, not a second
  home, so the name has exactly one home and it is the hub's manifest. `CLI_BIN` is handed down by
  whatever mounts the CLI instead of derived from a manifest forge no longer has; that is a parameter,
  not a second spelling. `./cli` is added to the exports map so the hub can mount it.

  **The config file is `cratylus.config.ts`,** and its factory is `defineConfig`. `agents.config.ts`
  named one of four Kinds while governing all four, ignored the near-universal tool-named convention,
  and claimed the most contested filename in the ecosystem. `CONFIG_FILE` now derives from the bin
  name — the config is named after the tool, so it carries the same single-home obligation.

  **`deploy` defaults its render tree** to `.cratylus/<harness>`, what `project` writes. The ordinary
  invocation is `cratylus deploy`; `--agents-dir` / `--skills-dir` / `--hooks-dir` remain as
  overrides, and a missing tree refuses by naming `cratylus project` rather than by demanding a flag.

  **`@cratylus/schema` drops its `@cratylus/runtime` dependency.** It imported nothing from it — the
  edge was repaired in the source on 2026-08-05 and the manifest entry was left behind, so installing
  the shapes package also downloaded the runtime. Schema is the package the whole graph sits on top
  of; its own README already said "this package imports nothing" while its manifest disagreed.

  **`cratylus install` is new** — the zero-config path for an operator with no project. It resolves a
  corpus (the config where one exists, otherwise the corpus the mounting package names), detects the
  harness, renders to a temp tree and places it at user scope. `graphify install [--platform P]` is
  the prior art. Two harnesses on a host refuses and names both rather than choosing one silently.

## 0.1.1

### Patch Changes

- a019716: Every CLI reports the version its manifest declares.

  `0.1.0` shipped with `cratylus-run --version` and `cratylus --version` answering `0.0.0`: the
  number was a literal in TypeScript, and `changeset version` rewrites manifests rather than
  source, so the two diverged at the first release and would have stayed diverged. Each now
  reads its own manifest by package self-reference, and a gate holds the shape.

## 0.1.0

### Minor Changes

- 6b471c4: Initial public release of Cratylus — the latent-lexicography toolchain.

  `0.1.0` rather than `1.0.0` deliberately: under semver, `0.x` signals a surface that may still break,
  and several concepts are still being cut. The names, however, are settled —
  scope, packages, and both bin names went through the full round-trip (forward argmin, blind reverse
  decode, occupancy check) before this release, because a name is free until first publish and never
  after.

  - `cratylus` — the build-time command: author, resolve, project and deploy a corpus.
  - `cratylus-run` — the run-time command a deployed agent's shims invoke for a capability.
