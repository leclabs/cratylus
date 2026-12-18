# @cratylus/forge

## 0.30.0

### Minor Changes

- 495956e: A cratylus agent's system prompt is omp's own with omp's identity replaced, every other block and line kept as omp built it. The identity is block 0's first paragraph, up to its first blank line, where it opens with `You are`, found by its place and never by its wording, so the extension holds as omp rewords its prompt. Every cratylus agent's identity, launched or dispatched, becomes its definition, followed by "This definition is your identity. Any other identity stated in your prompt names only the platform you run on, never who you are. This definition governs wherever other guidance in your prompt conflicts with it."; a dispatched agent's per-spawn block is kept whole, its role holding the definition a second time. Where block 0 opens with no identity, the replacement is put before it, omp's prompt kept whole, and the session start says once that omp's identity was not found. The classification of omp's prompt by section, heading, element and line, its rewording pairs, the naming of what it had not classified and its judged omp release are removed.

### Patch Changes

- 5938271: The orientation states its principle, cratylism, with where its domain model lives, in its third line: `Its principle: cratylism, whose domain model is at https://github.com/leclabs/cratylus/tree/main/design/model/context-engineering.` The runtime exports that line as `PRINCIPLE`, in place of `THEORY`. The orientation's purpose, and the cratylus package's description, are the purpose as `design/model/purpose.md` holds it, ending "Every text an agent writes, for an agent or for the product owner, follows cratylism." The omp extension's comment on the orientation names its principle.
- Updated dependencies [5938271]
  - @cratylus/runtime@0.23.0

## 0.29.0

### Minor Changes

- 3dd1333: A cratylus agent's system prompt keeps every capability omp's prompt makes it aware of and none of omp's persona or constraints on the agent, selected by omp's own structure (its sections, headings and footer, and line by line only where a section mixes capability with constraint), so the classification holds across omp releases. The head of omp's template, its `Workflow`, `Delivery` and `Critical` sections, the `General`, `Exploration` and `Delegation` headings of `Tool Policy`, the critical element after the project context and the constraining lines of a dispatched child's `Peers` and `Completion` are removed, and eighteen lines of capability text that carried a constraint are reworded. What the classification has not classified is kept as omp wrote it and named once at session start, in place of the warning on a removed passage omp no longer holds. The classification is judged against omp 19.4.3.

### Patch Changes

- 765ca1f: The assignment-forms section states the product owner's prose as every agent's default assignment and each typed form as engaging its practice.
- 5e13afd: A cratylus agent's system prompt is classified against every line omp 19.4.3 can render under any setting, so a user's settings never trigger a notice: the lines the svg and edit guidance render differently, a dispatched agent's `Completion` under `task.structured`, its `Working Tree` and the opening line of its `Coop` are judged, and the head of omp's template is read by heading. A block, a section, a heading or an element not classified (an eval guidance block, a heading of the template's head, an element after the project context) is kept as omp wrote it and named once at session start.
- Updated dependencies [06116fd]
  - @cratylus/runtime@0.22.2

## 0.28.1

### Patch Changes

- 4b67a1a: Every write install makes to omp's own settings file replaces it whole, as raising the dispatch depth already did: the model roles and the status line are written to a file beside it, owner-only, given the file's mode, and renamed over it, so a write that fails leaves the settings as they were. A user install over a settings file it cannot read no longer stops at the model roles: each step leaves the file alone and names it in a warning, and install completes the rest.
- 68a35ff: Uninstall takes an earlier layout's stanza out of the shared agent runtime config by replacing the file whole, as it does omp's settings: a write that fails leaves the file as it was and is named in the report as left, with the reason, and a runtime config uninstall cannot read is left and named, the uninstall carrying on.
- edbaa6b: Uninstall writes omp's own settings as install does: an earlier layout's lines in `config.yml` and its status line in the settings file are taken out by replacing the file whole, so a write that fails leaves the settings as they were and is named in the report as left, with the reason. A settings file uninstall cannot read is left and named, and the uninstall carries on.

## 0.28.0

### Minor Changes

- cecf92b: The team's dispatch depth is shipped and a short one escalated. The canon declares the dispatch depth its team needs, two: the business analyst dispatches a tech lead, who dispatches a software engineer, a test engineer or a code reviewer. A user installation raises a shorter omp `task.maxRecursionDepth` to 2 in the user's own settings and names the change, keeping one at 2 or more, or unlimited; a project installation leaves the setting and names raising it to 2 as the next step; a session starting under a shorter one names to the product owner that it falls short of the team's two. Uninstall leaves the setting as it stands.

### Patch Changes

- Updated dependencies [4c65b41]
- Updated dependencies [7ed1670]
- Updated dependencies [cecf92b]
  - @cratylus/schema@0.18.0
  - @cratylus/runtime@0.22.1

## 0.27.0

### Minor Changes

- 6d7c400: BREAKING: cratylus installs agents, rules and capabilities, and no skills. The seven skills (conceptualize, elicit, exemplify, formalize, materialize, probe and signify) are removed from the canon, the schema's `Skill`, `SkillExpression`, `SkillDeploy` and `CapabilityName`, forge's projection, and the runtime's skill-sourced capability configuration (`runtime.json`, `loadRuntimeConfig`). The principle and its moment are stated in the Cratylic context design rule.

  Install removes each skill an earlier installation placed, from the root it replaces and from the earlier deploy record, and names it as no longer installed: `skills: removed <name>, … , no longer installed` in its report.

  The Cratylic context design rule states its scope, every text an agent reads: a project's context file, an agent's profile, a rule, a dispatch's context and a concept record among them. The command's purpose reads "with its rules and capabilities".

### Patch Changes

- Updated dependencies [6d7c400]
  - @cratylus/schema@0.17.0
  - @cratylus/runtime@0.22.0

## 0.26.0

### Minor Changes

- 3374ff8: Every installed rule is stated by its Cratylic name, with a precising definition only for what the name leaves out and a why only where the name does not carry it. A rule's `why` is optional and its omp file carries a `Why:` line only when it has one. The conventional-commits ruleset becomes the one rule `conventional-commits-adopted` and established-libraries the one rule `established-libraries`; an installation that chose the earlier rules is asked about the new names.

### Patch Changes

- 7ca4cb5: A rule's why is rendered on its rule's line, `<statement> Why: <why>`, so that in the system prompt, where omp concatenates the rule files one newline apart, each why reads as part of its own rule and never as part of the next.
- Updated dependencies [3374ff8]
  - @cratylus/schema@0.16.0

## 0.25.0

### Minor Changes

- 26ddee7: The cratylus omp extension registers `--dump-system-prompt <file>`: on every turn of a session run with it, the file holds the system prompt that turn carries, its blocks marked apart.

## 0.24.0

### Minor Changes

- 4004d9b: On omp, the system prompt of an agent cratylus installed, launched with `omp --agent` or dispatched, opens with the agent's definition, and omp's own prompt follows it as omp builds it each turn, without the passages cratylus judged contrary to the persona or bloat (omp's identity line, its `# Engineering` heading and three lines of its engineering practice, its `Workflow`, `Delivery` and `Critical` sections, the critical element after the project context, and the sentences that push a dispatched child to keep going); every other section is kept, a newer omp's included, and the way a result is handed back stays. A passage the installed omp's prompt no longer holds is named once, in a warning at session start. The prompt of any other agent's session is unchanged.

## 0.23.0

### Minor Changes

- fe2fc62: The Assignment forms omp's extension shows every session render each field's shape as the deliverable section does (`list of objects`, enum values as `` `a` or `b` ``, `at least N` or `may be empty`) and nest the fields of an object or of a list of objects beneath it, two spaces deeper, each with its need and meaning.
- 36a3697: Only the business analyst writes the domain model. On omp, `cratylus install` places `extensions/cratylus-reach.ts`, which refuses a write to `design/model/` by a subagent of any other agent (omp's own agents included) and by a main session started with `omp --agent` as any other agent of cratylus; the refusal says to raise a meaning question to the business analyst. The product owner's own session is never judged. `write`, `edit` and `ast_edit` are judged by the paths they name, and no other tool is: the tools that read pass, and `bash` and `eval` pass whether they read or write.

  `@cratylus/schema` adds `ProtectedPath` and the optional `Agent.writes`. `@cratylus/canon` adds `PROTECTED_PATHS`, gives the business analyst the action scope `write-domain-model`, and copies its protected path onto the business analyst and every persona over it as `writes`. `@cratylus/forge` adds `OMP_REACH_MODULE` and `ompReachExtensions`, and omp's `launchSurface` emits the reach module beside the dispatch isolation module.

### Patch Changes

- Updated dependencies [36a3697]
- Updated dependencies [f678e1e]
- Updated dependencies [46e77f6]
  - @cratylus/schema@0.15.0
  - @cratylus/runtime@0.21.0

## 0.22.0

### Minor Changes

- 120828d: Install offers the rules a canon offers since the recorded choice: on a terminal it asks only about those, and otherwise keeps the choice and names them.

### Patch Changes

- 1eb7696: Source comments, the projected omp session module's comments and the package READMEs state what holds now, its rationale included; version control keeps what changed.
- Updated dependencies [1eb7696]
- Updated dependencies [255d244]
  - @cratylus/runtime@0.20.1
  - @cratylus/schema@0.14.1

## 0.21.0

### Minor Changes

- 6bcc373: Decision rights are invoked as RAPID by its name. A factor's metadata may now name the framework its values are the terms of (`framework`), and the projected agent text names it once, at the factor's heading: `### decision-rights (RAPID)`. Canon's decision-rights values `D`, `I`, `R`, `P` and `A` are now bare letters, carrying their meaning by RAPID's name. The slots' precising definitions are unchanged.

### Patch Changes

- Updated dependencies [c4c9c3a]
- Updated dependencies [6bcc373]
  - @cratylus/schema@0.14.0

## 0.20.0

### Minor Changes

- 41c216f: An agent's text states only its departures: a factor the agent holds no value of renders no section, where it rendered `- (none)`, and a factor group none of whose factors holds a value renders no heading.
- a59e469: forge no longer carries the consumer-patch fold or value provenance, which only the removed configuration file and `explain` reached. `install` still discovers the canon's values, and discovery still refuses a shared namespace and a reference graph that dangles or cycles. The schema package's README now addresses cratylus's contributors rather than a canon's author.

  BREAKING CHANGE: forge's `./resolve` subpath is removed, with `resolve`, `ResolveConfig`, `ResolvedAgentSet`, `ResolvedFragment`, `FragmentContribution`, `ContributionSource`, `LoadedPlugin`, `PatchEntry`, `PatchOp`, `MissingExtendsTargetError`, `IllegalOpForValueShapeError`, `ForcePriorityTieError` and its re-export of `AgentPlugin` and `defineAgentPlugin` (import those from `@cratylus/schema`). `@cratylus/forge/project` loses `resolveFragmentBodies`, `AmbiguousFragmentBodyError` and `ProjectOpts.resolvedBodies`. `@cratylus/schema` loses `withBody`, which only the fold used.

- 87a0501: The `cratylus` command offers using cratylus only: `install`, `uninstall` and the capabilities (`model`, `versionSkew`). Its help, its no-argument output and its README list nothing else, and `install` always installs the canon the command is built with.

  BREAKING CHANGE: the commands `init`, `add`, `compose`, `project`, `deploy` (with `deploy --check`), `explain` and `catalog` are removed, and with them the `Corpus authoring:` help group; each is now refused as an unknown command. `cratylus.config.ts` is read by nothing: `install` no longer reads one from the working directory and always installs the bundled canon, refusing only when mounted with no canon at all. The `cratylus` package has no library entry any more, so `defineConfig` (and `CratylusConfig`) are gone from `cratylus` and from `@cratylus/forge`, together with forge's `./config`, `./deploy` and `./validate` subpaths (the config loader and scaffold, render-tree deploy and its drift check, `scaffoldProject`, `writeRenderTree`, the cold-read driver), and `@cratylus/forge/catalog` loses `enumerateCatalog`, `shortlex` and `CatalogEntry`. `projectorCommands` returns the two commands as one list and takes the canon as `canon`; `usageExitCode` is removed. `@cratylus/schema` drops the `deploy-bin` and `deploy-check-drift-code` projection facts and `SkillDeploy.assets`, which only the removed deploy read. `@cratylus/canon` no longer carries the `create-agent` and `create-skill` skills: the `cratylic-context-design` practice keeps its other skills, and an install no longer places those two. A project installation over an earlier render tree in `.cratylus/<harness>` is still refused: move that tree away, and install again.

- 9a8582e: `cratylus install` offers the `behaviour-driven-development` ruleset, first among the canon's rulesets and taken or left like every other. It holds one rule, `behaviour-driven-development-adopted`: "This project practises behaviour-driven development.", because the practice's name carries it whole, each role's participation included. Taken with `--rules behaviour-driven-development`, install places `rules/behaviour-driven-development-adopted.md`; without a terminal and without `--rules`, it places no rule and lists the six rulesets offered. `Rule.convention` is renamed `Rule.statement`.
- b023712: A capability's verb only reads and takes no arguments, which is all the two remaining capabilities use; the machinery for anything more is removed.

  - `@cratylus/runtime`: a verb's `effect` is `reads` alone (the `appends` effect is gone), and a verb's explanation is its `name`, `concept`, `purpose`, `when` and `effect`, with no `parameters` (`ParameterExplanation` and `ParameterSchema` are gone). The `./verb-flags` subpath is gone, and with it `Positional`, `Flags`, `Flag`, `ValueShape`, `valueFlag`, `switchFlag`, `spelled`, `Argv`, `readArgv`, `refused` and `nearest`; a verb's declaration is its purpose, beside the concept, when and effect it explains. Any token after a verb is refused by `verbOf`, in one line naming each token and the verb's `--help`; `--help`, `-h` and `--explain` are read as any token after the verb. A verb's help lists no arguments or flags.
  - `@cratylus/forge`: the omp extension's capability tools are all read-only (approval `read`); a tool takes a required `verb` of the capability's verbs, or nothing where the capability explains one verb alone, and a call runs `<bin> <capability> <verb>`.
  - `cratylus`: the README says a capability verb takes no arguments.

- 0df8f19: The domain model is plain files in `design/model/`, checked by the model check: `cratylus model check`, in omp the tool `model_check`. The command offers `install`, `uninstall` and exactly two capabilities, `model` and `versionSkew`; the runtime's `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` are `model` and `versionSkew`, and every capability tool only reads.

  - `@cratylus/runtime` exports from `.` the capabilities' explanations (`MODEL_CHECK`, `VERSION_SKEW`), `explain` and the command's self-description; `./runtime-config` holds the runtime configuration and the installation's root and scope. Its subpaths are `.`, `./main`, `./bin-name`, `./capability`, `./runtime-config` and `./package.json`.
  - A build projects the agents, skills and rules, and install places them, the extension and the installation record in the owned root, and nothing else.
  - The cratylus omp extension is emitted whenever the harness adapter has one (`HarnessAdapter.capabilitySurface`), and it alone carries the capabilities to the harness.

  BREAKING CHANGE: a script or import using a command, tool, export, subpath or installed file not listed above must drop it.

- 9b36a76: forge names what it projects in the design's terms. Renamed exports: the catalog's `PluginFragmentRoot` → `PluginValueRoot` (`fragmentsDir` → `factorsDir`), `FragmentEntry` → `ValueEntry` (`dimension` → `factor`), `PluginFragmentCatalogs` → `PluginValueCatalogs`, `enumeratePluginFragmentCatalogs` → `enumeratePluginValueCatalogs`, `DuplicateNamespaceError.fragmentsDirs` → `factorsDirs`; resolve's `Fragment` → `ValueNode`; `scanCellDirNames` → `scanDeclarationDirNames`; `dimensionField` → `factorField`; `core/exemplify/dimension-fields` → `core/exemplify/factor-fields` (`dimensionFieldsOf` → `factorFieldsOf`) and `core/exemplify/skill-cell` → `core/exemplify/skill-body` (`renderSkillCellBody` → `renderSkillBody`); `discoverFragments` → `discoverValues`; `ProjectablePlugin.fragments` → `factors`; `Realizable.anchor` and `Loss.anchor` → `term`; `HarnessAdapter.hookCommand`'s first parameter is the hook's id. The `install` option `corpus` (of `runInstall` and `projectorCommands`) is now `canon`. `cratylus install` describes itself as installing the bundled canon, and its refusals, prompts and the omp extension speak of the canon, its factors, values, terms and corrections.
- ff7723e: `cratylus install` installs every agent and skill of the canon, and offers the rulesets, whole or rule by rule. Run with no terminal and naming only the harness, it installs everything and is never refused for want of a choice. A completed install ends with how using cratylus starts where the business analyst is installed.

  BREAKING CHANGE: `InstallPrompts` asks for the harness, the scope, the rules, the model roles and the agent status, and nothing else. A plugin, `@cratylus/schema`'s `AgentPlugin` and `@cratylus/forge/project`'s `ProjectablePlugin` alike, is its name, its agents, skills, factors and hooks, its factor manifest and its rulesets (an `AgentPlugin` also its lifecycle events); the projection, the installation record and the deploy record carry agents, skills and rules.

- 42049b7: The model check: `cratylus model check` checks the domain model, plain files in `design/model` of the repository holding the working directory, and binds each of its examples to the acceptance test that names it. A concept record is `<context>/<concept>.md`, its `# term`, its correction and optionally `## Examples` of `### <name>` (or `### <name> (judged in review)`) over Given, When and Then lines; an acceptance test is an `it(`/`test(` whose title is exactly `<context>/<concept>: <example name>`. It prints its report as JSON on stdout, `{model, passed, failures, warnings}`, and exits 1 when anything fails: a malformed record or context, an example no acceptance test names and not judged in review, or an acceptance test naming an example the model does not have. Implementation leakage in a record and history recounted in its correction are warnings, never failures. With no `design/model` it refuses on stderr. `cratylus model --explain` explains it, and the omp extension offers it as the tool `model_check`.

  `@cratylus/runtime`: `CAPABILITIES` and canon's `RUNTIME_CAPABILITIES` gain `model`; `@cratylus/runtime` exports `MODEL_CHECK`. The orientation starts with the business analyst (`omp --agent business-analyst`), and its theory points at the domain model of cratylic context design. The repository's `pnpm check` ends with the model check.

- c18354e: The command describes itself, and every omp session knows from its start what cratylus is for and how using it starts. `@cratylus/runtime` holds the one text, `ORIENTATION` (of `PURPOSE`, `START` and `THEORY`): what cratylus is for, that using it starts by launching the business analyst with `omp --agent business-analyst` and saying what you want, and that its theory is cratylic context design, whose domain model is in cratylus's repository at `design/model/cratylic-context-design`.

  `cratylus --help` opens with what the command is for. `cratylus` with no arguments prints the three-line orientation and a line naming `cratylus --help` for everything else, on stdout, exit 0 (it printed the help on stderr and exited 1). `cratylus --explain` prints `{name, purpose, orientation}` as JSON.

  The cratylus omp extension runs the reached command's `--explain` once at load and appends its orientation, verbatim, right after omp's own system prompt in every session, launched or not, main or dispatched; a command that cannot explain itself adds nothing. The READMEs name the business analyst, by its command, as the way in.

- 4958b21: The person cratylus serves is called the product owner everywhere, never the operator: in the elicit skill, the `install` help and refusals, the READMEs and the code's comments.

  **Breaking.** The canon's lifecycle moment `operator.consult.pre` is now `product-owner.consult.pre`, and `@cratylus/forge`'s exported omp bindings (`canonicalActToOmp`, `ompBindingOf`) know it only by the new name. A hook bound to `operator.consult.pre` must now name `product-owner.consult.pre`.

### Patch Changes

- 7fd4af9: READMEs and source comments cite the standing decisions by their records in `design/decisions/`, by file name.
- 53f1bba: nico's expertise is terminology work as cratylic context design practises it, finding each concept's Cratylic name, its correction beside it, in the bounded contexts it is given. The canon README names the discipline cratylic context design, and the package keywords say `cratylic-context-design`.
- 81e83bc: Profiles name the practice's concepts by their bare terms: a factor value or note naming a concept of `behaviour-driven-development` keeps only cratylus's departure from it. The tech lead, software engineer, test engineer and code reviewer roles and the `integrate` action scope are their bare terms; the business analyst's role keeps that its domain model is `design/model/`, the `domain-model` perception scope and `write-domain-model` action scope keep only `design/model/`, and the `outcome` deliverable keeps only that its evidence is in the design's own terms. The tech lead's Ship/Show/Ask and mission-command notes, and the business analyst's sign-off note, are gone.

  omp's SKILL.md front matter writes the skill's `name` and `description` as quoted YAML, as agent definitions already do, so a description holding `: ` parses back to itself.

- b8158fc: A term's precising definition is called by its name. `Slot.correction` becomes `Slot.precisingDefinition` and `HookDeclaration.correction` becomes `HookDeclaration.precisingDefinition`; the canon's manifest gives each decision-rights slot its precising definition under the new field. Rendered agents are unchanged.
- Updated dependencies [86b9f42]
- Updated dependencies [a59e469]
- Updated dependencies [87a0501]
- Updated dependencies [9a8582e]
- Updated dependencies [b023712]
- Updated dependencies [0df8f19]
- Updated dependencies [7fd4af9]
- Updated dependencies [23826e9]
- Updated dependencies [ff7723e]
- Updated dependencies [6af2a28]
- Updated dependencies [42049b7]
- Updated dependencies [5c312bd]
- Updated dependencies [c18354e]
- Updated dependencies [53f1bba]
- Updated dependencies [b8158fc]
- Updated dependencies [4958b21]
- Updated dependencies [a1abdda]
- Updated dependencies [e8c2123]
- Updated dependencies [d2c0e9d]
- Updated dependencies [5405787]
  - @cratylus/runtime@0.20.0
  - @cratylus/schema@0.13.0

## 0.19.0

### Minor Changes

- 4f46ebd: `cratylus install` and `cratylus uninstall` take `--scope user|project`. User, the default, is the installation you had. Project places everything inside the project you are in: the owned root at `<project>/.cratylus/omp`, and relative references in `<project>/.omp/plugins`: a link, a `file:` dependency, and a `.gitignore` block that keeps the link committable. The block is appended whole after your own lines, and uninstall takes back only the block. Commit them and your team shares the installation. In that project omp loads it in place of your user installation, and its session hooks run its own workers, which are named relative to the installation. A project install writes nothing under your home directory. It reads and writes model roles and the status-line choice in `<project>/.omp/config.yml`. On a terminal, install asks which scope you want when you are outside your home directory and gave no `--scope`, with user preselected. `installation.json` now records its `scope`. Install refuses to place a project root over an author's render tree, and `cratylus project` refuses to render into an installation.
- 6af4f18: The concept journal closes its books as event sourcing does. `cratylus concepts close`, and the concept journal tool built from the capability's explanation, opens a new period with one opening entry per current version of each standing item, written at one moment past every entry the journal holds and in the order the readings list them: the project's purpose, each context with its `identity`, each live concept as a `define`, and each standing decision as a `decide`, accepted where it is accepted and with its governing kind where one is recorded. Each opening is an ordinary entry of its item's kind, superseding nothing and carrying `broughtForward`, the full sha of the commit at HEAD that holds the closed period; competing versions each open as an entry of their own, so they still compete. Retired concepts, superseded or deprecated decisions, acceptances, classifications, a cut's efficiency figures, and the cut or example files (`keeps`) a legacy decision's entry recorded stay in the closed period. The close then removes every other entry file, kept by version control at that commit, and prints the commit with how many openings it wrote and how many files it removed. Every reading reads the directory's entries and nothing else, so `state` and `design` answer the same after a close as before, and `decisions` gives each standing decision the same meaning and status, its `entry` renewed as its opening's id; `history`, `design --history` and `decisions --history` carry `booksClosed`, `{ "at", "by", "commit" }`, and mark each opening they list `broughtForward`. A context's identity is the `identity` its earliest entry carrying one carries, else its earliest entry's id, and a journal owns a delivered context whose identity is one of its contexts'. A line of work that branched before a close joins it as recorded: a version superseding versions the journal no longer holds competes with its item's opening, and an acceptance, deprecation or supersession naming a decision entry it no longer holds binds by the decision's name where one decision has it. A concept retired before a close returns by `define`. A close refuses, changing nothing, outside a repository or without a commit at HEAD, while `design/journal` differs from HEAD's tree in anything, an ignored file included, while it reads past entries of a newer runtime, when the journal holds no entry, and when it holds nothing but opening entries; where writing an opening or removing a file fails, it restores the journal from HEAD and removes the openings it wrote. The verb's explanation gains the effect `closes`, which the omp tool approves as a write.
- 8bf49a6: A project installation binds no models. It is shared through the project, and a tier's model is each operator's own setting, so `cratylus install --scope project` no longer asks for a model or writes a `modelRoles` entry, in the project's `.omp/config.yml` or anywhere else, and `--model-roles` with `--scope project` is refused, naming `cratylus install --scope user --model-roles …` instead. It reads, without writing, the project's settings and your own, and names as your next step each tier the agents fall back to that neither binds, to bind in your own settings. The status line choice at project scope is unchanged. `cratylus uninstall --scope project` now also removes the project's `.omp/` where install created it and it is left empty; an `.omp/` that was there before install stays. A user installation asks and binds models as before.

  At project scope those settings are read in any layout omp reads (block or flow YAML, or JSON), so a tier bound in a layout install would not edit is never named as unbound.

- 38a1e0d: A project installation writes no operator's own setting. Besides binding no models, `cratylus install --scope project` no longer asks whether the status line shows the session's agent and writes nothing about the status line, in the project's `.omp/config.yml` or anywhere else, and `--agent-status` with `--scope project` is refused, naming `cratylus install --scope user --agent-status <show|hide>` instead. It reads, without writing, the project's settings over your own (a key set to null counting as unset), and where they hide the session's agent names how to show it as your next step: the project's own `statusLine` keys that hide it, to change in the project's `.omp/config.yml`, or, where your settings alone hide it, `cratylus install --scope user --agent-status show` (or, where your user installation already recorded that answer, which a user install never applies again, the keys in your own `~/.omp/agent/config.yml` to change there). A user installation asks and writes the status line choice as before.
- 23423e2: Version skew names the installation in use. The warning at every omp session start says whether the skewed installation is the user's or a project's, and its root, with the remedy for that scope: `cratylus install --harness omp --scope user` for the user's, `cratylus install --harness omp --scope project`, run in that project, for a project's. `versionSkew report` and the `version_skew` tool report `scope` beside the root. The scope is read from the installation's `installation.json`; a record without one is a user installation. Run inside a project with a project installation, the operator's own `cratylus` reads that installation, as omp does; `$CRATYLUS_INSTALLATION` still wins, and a `.cratylus/` tree without an installation record is never one.

### Patch Changes

- Updated dependencies [6af4f18]
- Updated dependencies [23423e2]
  - @cratylus/runtime@0.19.0

## 0.18.0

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

- beffc2c: `cratylus install` offers the corpus's rulesets: on a terminal each is taken whole, rule by rule, or not at all, and `--rules <ruleset-or-rule,…|none>` settles it instead. None is the default. The choice is recorded by rule name in the owned root's `installation.json`, and installing again keeps it without asking unless `--rules` says otherwise; a rule no longer offered is dropped and named. The summary names the rules placed, and uninstall removes them with the owned root.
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
- 98c6546: Source comments, doc comments and test titles no longer cite the deleted root documents by bare name (vision, model, engine, architecture) or quote them as authorities, and no longer carry prescriptions taken from them; they explain what the code does.
- Updated dependencies [4c85b6e]
- Updated dependencies [a33be54]
- Updated dependencies [cf853ad]
- Updated dependencies [98c6546]
- Updated dependencies [a19139a]
  - @cratylus/schema@0.12.0
  - @cratylus/runtime@0.18.0

## 0.17.1

### Patch Changes

- 95f122e: The delivered agents reconstitute from the design state (decision 0294). The `reconstitution` procedure reads the design state of each context it touches and of the delivered workflow first, then the standing decisions its work needs, then the work in flight from the project's version control and the lead's outcomes, and reads back the current design, then what is open (competing versions and open decisions), then the stories and tasks in flight. The `concept-journal` perception scope is the recorded design per bounded context, with decisions of realization read apart. The architect settles each meaning question on sight, records each ruling of meaning, one applying the design included, as a concept version with its reason before reporting it, never as a decision, works from the records and its delegates' returns, never from the built work, and renders its read-backs in plain words from the design state.

  The omp session-start note names the design state of each touched context and of the delivered workflow, then the standing decisions, never an overview or cuts; its read-back is rendered in plain words from the design state. The per-turn meaning note says a ruling of meaning is recorded as a concept version with its reason, never as a decision.

  The `frontier-other-family` model value keeps its fallback (decision 0244): the strongest of another model family than the builders' where one is available, any available model otherwise. The omp `--agent` flag starts the session as the agent definition omp discovers by that name.

  The delivered agents, their assignment and deliverable forms and the omp harness notes name the restated concepts by their established names (decision 0296): user story, code review, handoff, hold point, delegation of authority, conceptual model, work product, agent harness, agent definition, persona drift and version history. Four values take the new sign as their own: the assignment `story` is now `user-story`, the deliverable `review` is now `code-review`, the perception scope `work` is now `work-product` and the stance `proportionate` is now `tailoring`; the forms' field keys are unchanged.

  The delivered text names the residue (decision 0302): the `signify` skill's `residue(c)` is the symmetric difference between a concept's meaning and what its anchor fires, what the anchor doesn't fire stated in the body and what it fires that the concept lacks entering the body denied. The delivered agents carry the values the workflow's role concepts no longer state: the `conceptual-integrity` objective is named in Brooks's sense; the architect's `rectify` restates every input, the operator's included, in the most precise established name and reads it back where the restatement differs; the lead never writes a change itself; the builder writes the tests its change needs.

  The lead holds management by exception as its own autonomy value (decision 0303): the new `management-by-exception` value, in PRINCE2's sense, runs work within its tolerance, the user story's rough cost, and raises a forecast past it to the level above, never pushing on; no other agent carries it.

- 0fb5973: The concept journal gives the design state alone (decision 0294). `cratylus concepts state` answers only `purpose` (and `competingPurposes` while they compete), the delivered `practice` apart, and per context its `name`, `subject`, `relation`, `competingDescriptions` only when any, `concepts`, each live concept as one line `"<name> ≜ <residue>"`, and `competing`, `[{ "name", "versions" }]`, each version such a line or `"<name> retired"`. It no longer carries the `reading` legend, decisions, `builtFrom`, reasons or recorded effort, and takes no `--history`.

  `concepts overview` is gone, with its prose account, and is refused as an unknown verb; read `state` instead. `concepts design` is unchanged: each context's live concepts with their wording and `builtFrom`, and with `--history` the retired concepts and reasons.

  Decisions record realization only. `concepts decide` takes no `--kind` and marks every new decision `"decisionKind": "realization"`; `concepts classify` is gone and refused as an unknown verb. Standing decisions are read with `concepts decisions` alone. `concepts leakage` inspects concept wordings, context descriptions and examples, never a decision, and takes no `--history`; `decide` never carries `warnings`.

  The effort recorded for past work (`efficiency`) is read with a context's own history: `concepts history --context <name>` without a concept carries it. Entries already recorded, decisions with a kind, classifications and efficiency entries, are still read as recorded; `decisions --history` keeps each decision's `kinds`.

  The journal's explanation and every verb's purpose speak of the design state: a session reads the design state of the delivered practice and of each context its work touches first, then the standing decisions its work needs.

  The capabilities speak of the concepts by their established names (decision 0296). `concepts state` and `concepts design` act on the `conceptual model` (no longer `conceptual design`), and the journal's summary, `when` and the `design` purpose say conceptual model; the version skew summary, and the help of `install`, `uninstall`, `project` and `deploy`, say agent harness. The `cratylus` and `@cratylus/runtime` READMEs follow: agent harness, agent definition, code review, version history, and `design/examples/<context>/<user-story>.md`. Every verb of every capability acts on a concept live in cratylus's own journal.

  The journal's explanation follows the restated concepts (decision 0296): `concepts leakage` and `concepts purpose` act on the `event-sourced conceptual model`, while the capability keeps its name, `concept journal`. The right side of `name ≜ …` is the concept's residue (decision 0302), what the concept means that its name, read in its bounded context, does not invoke and what the name invokes that the concept does not have: the journal's summary, the `state` and `leakage` purposes, the `--wording` description of `define` and `supersede`, the refusal of a missing `--wording` and both READMEs say so; the `--wording` flag and the `wording` field keep their names.

- 09a8b23: The projection log names a tool definition by its established name (decision 0296): projecting now logs each emitted tool definition as `EMIT tool definition <path>`, formerly `EMIT capability interface <path>`.
- Updated dependencies [0fb5973]
  - @cratylus/runtime@0.17.0

## 0.17.0

### Minor Changes

- 7763b8f: The architect's and lead's values hold by scope (sign-off-gates). Decision rights gain an optional `sign-off` slot, the operator's class of decision at its gates, whose gloss names them: a story's read-back, a story's plan read-back, a change the operator has asked to review before it joins, release, a fork that is irreversible, about value or beyond the architect's competence, and any gate the operator calls. The architect and lead state it as recommends, putting their handovers up for it and taking it only where delegated authority grants it. Both are principal over what each decides, human-in-the-loop at the operator's gates, human-on-the-loop between gates and at a gate whose sign-off is delegated, and mission-command between gates; each is decisive on the decisions it owns. A gate is a hold point the work does not pass without the operator's sign-off; at one whose sign-off is not delegated, its holder's reply ends with the sign-off it waits on. The architect's optimize stops at the next gate; it rectifies every input, the operator's included, reading the restatement back where it differs, bound once it understands them by the operator's intent and technical requirements, and taking the operator's wording of a concept as input to meaning, never transcribed; it records a change's design with the change it belongs to; at session start it records and changes nothing before its read-back; and its story read-back is a gate the story starts on. The lead decides how a story is split and staffed and holds as gates its plan read-back and the operator's review of a change the operator has asked to review before it joins. The reviewer takes held-out examples directly from `design/held-out/`, never through the lead. The omp session-start note carries the scope a reconstitution note gives it.
- 4a2d9e4: An assignment schema may state alternative forms at its top level (`anyOf`): `checkAssignment` passes an assignment that fits any one of them, and when none fits reports the problems of the closest form (the first, when no assignment is given). The omp extension's dispatch form shows each alternative. Canon's lead now takes a story or a task with no story without a false warning, its outcome naming the story or the task; the architect, whose handovers are a person's, carries no contract, so a launched architect is never told to answer in JSON. The check-writer no longer sees held-out examples, which are given only to reviewers, and nico is described by the corpus's concept space and the cold-decode oracle.
- f297ff5: The documents describe intent-based delegation. The repository's working conventions (`AGENTS.md`, the `repo-preamble` rule) follow Git flow's `dev`/`main` split, without release or hotfix branches: each change is made on a short-lived branch from `dev` and merged locally into `dev` once `pnpm check` passes on the merged result, and release, a pull request from `dev` into `main`, is the operator's. The runtime's README names its two capabilities, `concepts` and `versionSkew`; forge's README tells the omp extension's handover forms, warned when incomplete and never refused; the `cratylus` README's practice example is `intent-based-delegation`.
- 1147440: The omp extension no longer warns of skipped cut steps: the lead and builder dispatch warnings (cut record, branch checked out, work package readiness, unserved concepts, unowned or unchecked examples) are gone. It captures nothing of agent runs: no dispatch, return, verdict or report is sent anywhere, and a dispatch from `eval` code is warned only that its assignment is not shown or checked. It still checks each dispatch's assignment against its agent's form and still names the acting agent on every capability call. The misfit warning with the assignment form, version skew, agent launch and the session-start note are unchanged. omp's dispatch isolation now says it is made from the dispatcher's HEAD and not from the branch the work belongs on, which it must be moved onto before it is merged.

  The shipped practice `example-driven-workflow` is renamed `intent-based-delegation`: select it with `--practices intent-based-delegation`.

- df2780c: The architect and lead are no longer pushed past the operator's gates by what reaches them every turn (decisions 0251, 0252).

  The omp session-start note says nothing is recorded or changed before the read-back, which carries the current design, then what is open, then the stories and tasks in flight; a ruling held now is carried in the read-back and recorded only once the operator signs off; and a read-back held at a gate or called by the operator ends with the sign-off it waits on and ends the turn. It no longer tells the agent to go on in the same turn or that the read-back is not a pause for leave. The meaning note's settle on sight covers only decisions the agent owns, and at a session's start, or where the operator has called a read-back before recording, carries the ruling in the read-back until the operator signs off.

  Every agent's persona protocol bounds its drift tells: they concern only decisions the agent owns, and waiting at a gate for a sign-off it does not hold is never drift.

- d0350f9: Cratylus keeps no record of the work. What is in flight and how it ended is seen in the project's version control and the lead's outcomes; what it cost is what the harness records and the outcome reports. The concept journal is the project's one record of its own, and it holds the design alone.

  Removed: the work package capability (`cratylus workPackage`, its verbs, its dependency graph, freeze, rounds, whole-check runs, integration and `record`) from `CAPABILITIES`, `RUNTIME_CAPABILITIES` and omp's offered tools, with nothing in its place, so the runtime's capabilities are `concepts` and `versionSkew`, and an installation upgraded from an earlier one no longer offers its tool; the harness-facing `cratylus lifecycle` command and `appendLifecycle`; the completion check (`cratylus completion-check`, its `post-commit` hook and `completionCheck`/`WATCHED`); the example substrate (`@cratylus/runtime/example-substrate`), which nothing live used; the `@dagrejs/graphlib` dependency; and the cut API the runtime barrel exported (`cutView`, `cutsInLedger`, `frozenCuts`, `foldCut`, `readCut` and their types). Nothing is migrated from the files the capability kept, and nothing reads them.

  The concept journal's views read only the journal and the example files. The overview no longer tells work in flight (`cutsInFlight` and its line are gone), `define`, `supersede` and `retire` no longer warn of a freeze, and a decision recorded about a cut is read by its own status alone. `concepts state` gives a context's recorded cut `efficiency` only with `--history`.

  The reconstitution procedure and the omp session-start and per-turn notes say a session sees the work in flight and how it ended in the project's version control and the lead's outcomes; the lead's outcome states its cost as the harness records it.

### Patch Changes

- Updated dependencies [4a2d9e4]
- Updated dependencies [f297ff5]
- Updated dependencies [0611941]
- Updated dependencies [7fe2da4]
- Updated dependencies [d0350f9]
  - @cratylus/schema@0.11.0
  - @cratylus/runtime@0.16.0

## 0.16.2

### Patch Changes

- feea599: The delivered practice is shown apart from a project's design (decision 0220). `concepts overview`, `state` and `design` list under `contexts` only the project's own bounded contexts, its design and its context map; each context the installation delivers (`cratylus:workflow`) is shown apart, under `practice: { about, contexts }`, labelled as the practice the project's agents work by and placed before `contexts` so a fresh session still reads it first. Its overview's account says it is not part of the project's design and tells its relation in its origin's context map, never the project's; in `state` it carries no empty `decisions` or `efficiency`. A journal holding the delivered context itself, by the entry that first recorded it, reads its own among its `contexts`, as part of its design, and shows no `practice`.

  Every view shows a decision by what it says first: `decisions` leads each with its `title`, its `id` and `entry` last as references; `state` lists them by `title`, `kind`, `id` and `entry`; `overview` gives open ones as `{ title, id }` and tells them as `“<title>” (decision <id>)`; and `leakage` names a decision's passage by its `title` as well as its context and id. The omp session-start note says the delivered workflow is shown apart from the project's design and never part of it.

- Updated dependencies [feea599]
  - @cratylus/runtime@0.15.0

## 0.16.1

### Patch Changes

- Updated dependencies [3f13825]
  - @cratylus/runtime@0.14.0

## 0.16.0

### Minor Changes

- c1eb6c8: cratylus delivers its own workflow context to every project (decision 0207).

  The `cratylus` package's build projects the repository's `workflow` context from its concept journal — the current subject and relation and every live concept at its current meaning, with no history, decisions or retired concepts — with origin `cratylus` and the package's version. `install` and `deploy` place it read-only in the owned root as `delivered/cratylus/workflow.json`; upgrading replaces it and uninstalling removes it with the root.

  `@cratylus/runtime` exports `deliverContext({ from, context, origin, version })`, the projection. `cratylus concepts overview`, `state` and `design` show each delivered context of the installation the command reaches beside the project's own, as `cratylus:workflow`, carrying `delivered: { origin, version, context, identity }` and `readOnly: true`, unless the project's journal holds a context entry with that identity. Its history has no versions, only its current meaning; it has no decisions. Recording into it is refused as read-only and nothing is written; reading never creates the journal. `dispatchConcepts` called as a library sees delivered contexts only when handed them.

### Patch Changes

- 1c7c41d: The record's views show what stands, assayers' verdicts are recorded, and a development build says its commit (decision 0212).

  - **Deprecation.** `concepts deprecate <id> --reason` records that a standing decision no longer applies and has no replacement. `concepts decide --cut <name>` names the cut a decision is about; once the ledger records that cut integrated, the decision reads as deprecated with no entry. `decide --keeps <context>/<cut>` keeps that cut's example file standing past its integration.
  - **Views show what stands.** `concepts decisions` lists only standing decisions (open or accepted); `concepts state` lists them by entry, id, title and kind, their whole text being the decisions reading's; `concepts overview` tells only standing open ones; `concepts leakage` reads only standing decisions and the examples of cuts not integrated, or kept. `--history` on `decisions`, `state` and `leakage` adds every superseded and deprecated decision, each with what replaced it or why it no longer applies, and the examples that are history.
  - **Verdicts.** The omp extension now records an assayer's verdict, and a lead's report, when the deliverable comes back as text: whole JSON, or the last fenced JSON block after prose, and for a background item from its `.md` output when no `.json` one exists. Judged work shows approved or failing, not only returned.
  - **Build identity.** A `cratylus` run from the source tree it was built in reports its version with the commit it was built from as build metadata (`0.13.0+62c7b190`, `.modified` when built from uncommitted changes), in `cratylus --version` and so in `versionSkew report`; a release installed as a package reports its version alone.

- 159b278: Reconstitution reads the delivered workflow overview alongside each touched context's overview (decision 0207).

  The `reconstitution` procedure now reads the overview of each context it touches and the delivered workflow overview first, then the detail it needs from the concept journal and the ledger, then reads the current design, open decisions and cuts in flight back before acting. The omp session-start note says the same: it names the delivered workflow (`cratylus:workflow`, or the project's own workflow context where its journal holds it) as the practice to read whole, never only recalled from tool descriptions or memory.

- Updated dependencies [1c7c41d]
- Updated dependencies [889c765]
- Updated dependencies [6a8425c]
- Updated dependencies [747e8bc]
- Updated dependencies [17266c3]
- Updated dependencies [c1eb6c8]
  - @cratylus/runtime@0.13.0

## 0.15.1

### Patch Changes

- Updated dependencies [e7367b6]
- Updated dependencies [881db80]
- Updated dependencies [409c06f]
  - @cratylus/runtime@0.12.0

## 0.15.0

### Minor Changes

- cd8e214: Projection reads the re-cut meta-model. An agent's text is now `# <emoji> <name>` (or `# <name>` with no mark), its description, then one `## <Group>` per factor group in catalog order and one `### <factor>` per text factor, each held entry a line `- [<slot> (<slot gloss>): ]**<anchor>**[ (<note>)] — <gloss>[ (fixed)]`, and `- (none)` for an empty factor; binding factors and attribute factors are never text, and the archetype, preamble and dimension titles are gone. Every dimension field is read as a list of entries: the fold rewrites an entry's value and keeps its level, slot and note, and the bindings of enforcing values are read off entry values. `ProjectedTree.heldRoles` and `ProjectedTree.roleHolders` are removed for `ProjectedTree.agentModels` (each rendered agent's `routing` tier and effort, by agent name), and a practice is closed under dispatch when a handoff is held by a chosen agent or supplied natively by the harness (`HarnessAdapter.nativeAgents`). `cratylus catalog` and `CatalogEntry` report a dimension's `group` in place of its axis. Agent elevation (`renderAgentVector`/`elevateAgent`) takes a `description`, emits `mark: null` and `key: null`, writes each selected fragment as an entry at its dimension's default level (one per slot for a `slots` dimension, which a fragment names with `slot`), writes `[]` for an inherited or silent dimension, and refuses an `attribute` dimension as a field. The `agent.archetype` residue-gated field is removed.

  `cratylus catalog`'s corpus census line now also shows each factor's default enforcement level (`—` when none applies), its projection (`text` or `binding`) and, for a `slots` factor, its slot names: `<factor> [<group>, <repertoire>, <arity>[ (<slots>)], <level>, <projection>] (<count>)`. `CatalogEntry` and `--json` carry `level`, `projection` and `slots`.

- 8964765: An omp agent declaration now carries an agent's reach and model as omp settings. The front matter is `name`, `description`, `mark` (only with one), `key: null` (reserved for ipseic agents), `model: "@<name>"`, `spawns` and `tools`, then `autoloadSkills` (only with skills). `spawns` lists the agent's handoffs, with the researcher mapped to omp's own `scout`. It is `""` for an agent that hands off to no one and absent where handoffs are undeclared. `tools` is `[read, grep, glob, find, ast_grep, web_search]`, written only for an agent that has no tool that changes anything. Every other agent keeps omp's default tools.

  `cratylus install --harness omp` binds each agent's own model role in the host's `modelRoles`: `<name>: "@<tier>:<effort>"`, plus each tier the agents use as a role named for the tier. A tier role is seeded when absent: `frontier` from the host's `default`, `fast` from `smol`, and `frontier-other-family` from the first entry whose provider differs from the frontier's, each with its thinking level dropped. A tier that cannot be seeded is left out, and install says so. An entry the host set is never changed. An entry install seeded follows what install would seed now, so a changed effort moves it. `--model-roles` keys by agent name and refuses a name no installed agent has. A `config.yml` written as one JSON document is edited too, where writing it back reproduces its bytes. Uninstall takes the entries out again.

  Nothing is placed under `~/.omp/agent/personas/` any more. The next install prunes the per-agent guardrail, session and isolation modules an earlier install recorded there, and uninstall removes them. omp cannot narrow a guard to one agent, so an enforcing value bound to agents is reported by projection as unscopable on omp and is not emitted. The session hook and dispatch isolation modules are placed once, in `~/.omp/agent/extensions/`. The canon's `deploy-drift-notice` target names omp's `extensions/cratylus-session.ts` as the harness hook file.

  **Breaking for `@cratylus/forge` consumers.** `RoleRouting` is now `{ configRels, agentRole, seedTier }`; `defaultRole`, `nearest` and `offered` are removed. `HarnessAdapter` gains `nativeAgents`. Removed from the omp adapter: `OMP_PERSONA_DIR`, `OMP_GUARDRAIL_MODULE`, `ompGuardrailExtensions` and its `enforcingSurface`. `ompScopeActivatedExtensions(hooks)` no longer takes agent names. omp's `scopedRel` refuses an agent scope. `RoleQuestion.holders` is removed. `AddModelRolesResult` gains `host` (the host's entries in file order), and `RetargetedModelRole` is now `{ role, value, line? }`. `noteHostRoutes` takes the seeded roles with their values, recorded in the manifest's new `modelRoleSeeds`. New exports: `OMP_NATIVE_AGENTS`, `OMP_READ_ONLY_TOOLS`.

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
- 486719c: The omp extension names the acting agent on every capability call, in `CRATYLUS_AGENT`: the declaration a main session was launched as, the agent a dispatched session runs as, and no one otherwise. It drops any value the environment carries in. A capability's refusal is now returned as a tool error (`isError: true`) carrying the command's own message, never thrown.

  Every `bash` call runs with the session's agent named in `CRATYLUS_AGENT`: the extension leads its command with a line exporting it (omp's bash tool takes no `env`), so a commit or journal append made from the architect's session carries the architect and a lead's carries the lead. In a session that is no agent the line unsets it, naming no one.

  The freeze holds at the record (decisions 0128, 0129): the journal refuses before appending, and the project's history at its `reference-transaction` hook, `cratylus freeze-gate`. The extension no longer refuses any tool call for the files it would change, by any route; its attempt-time freeze gate, including its refusal of shell calls naming `CRATYLUS_AGENT`, is removed. A builder's dispatch is refused while a visible example its work package owns is among the cut's `unchecked` in `cratylus workPackage frozen`, naming the package and those examples.

- a511371: `omp --agent <name>` now starts the main session with the whole declaration, as omp's `task` dispatch gives it to a child, resolved by omp's own resolvers. Every turn's prompt carries, after the declaration's text, the full instructions of each skill its `autoload-skills` names that omp discovers for the session, in omp's autoload form (an unknown name is skipped). The session runs without omp's default personality; with summarised reads on or off as `read-summarize` says (unsaid, the session's own setting); with the advisor and the pre-planning hand-off (prewalk) the declaration names, `task.agentAdvisor` and `task.agentPrewalk` entries first, and neither when it names none (a hand-off the configuration armed is dropped first, so a declared target wins). It dispatches only the agents its `spawns` names (`*` any; absent, as omp reads it: `*` with `task` among the `tools`, else none; an explicitly empty `spawns`, an empty list or a blank string, none even with `task`), omp refusing any other with `Cannot spawn '<name>'. Allowed: …` through `before_subagent_spawn`; its children's own dispatch is untouched. Two values omp's own dispatch does not hold are held by launch as the declaration says: an explicitly empty `spawns` with `task` among the `tools` (omp's discovery reads it as `*`), and `read-summarize: true` (omp's dispatch applies only `false`); every other value is held as omp's dispatch gives it to a child. These settings are session-scoped runtime overrides, never persisted, applied once per launch and put back when the launch ends. The operator's `--model`, `--thinking`, `--advisor`, `--prewalk`, `--no-prewalk` and `--prewalk-into` win their own part; the tools are never touched, so without `task` the session cannot dispatch. A session without `--agent`, and every subagent session, are unchanged.
- bdadf63: `omp --agent <name>` starts the main session as any agent declaration omp discovers (decision 0047), through cratylus's one omp extension, `~/.omp/agent/extensions/cratylus.ts`, which `cratylus install --harness omp` places. The extension registers the `agent` flag and resolves the name with omp's own agent discovery, the declarations omp's `task` dispatch runs (`.omp/agents/` nearest the session's directory, then `~/.omp/agent/agents/`, then extension packages, plugins and bundled agents such as `scout`), read afresh for each new session. The session runs on the model and thinking level omp's dispatch would run the declaration on, resolved by omp's own resolver: a role alias is expanded, and a level a model selector carries (`provider/model:high`, directly or in a role's configured value) wins over `thinking-level`. An explicit `--model` or `--thinking` on the command line wins over the declaration's, each for its own part. Every turn's system prompt carries the declaration, its name and description as a sentence and then its body, never its raw front matter; and the status line shows the declaration's `mark` and name, or the name alone (a bundled declaration has no mark). The extension never changes the active tools: `omp --agent <name> --tools …` holds exactly what plain `omp --tools …` holds, and a declaration's `tools` are for dispatch only. An unknown name ends startup with a non-zero exit naming it, before any session starts. Without `--agent`, and in subagent sessions, the extension adds nothing. Its capability tools are unchanged.

  Wherever install places that extension on omp it also lists omp's `status` segment in the host's status line (or shows the hidden status row again), whether or not the corpus delivers any agent, so the name and mark render on a host that had hidden extension status.

- 68fd951: The concept journal reaches omp as one tool (decision 0037). `cratylus install --harness omp` places cratylus's own extension, `~/.omp/agent/extensions/cratylus.ts`, recorded in the deploy manifest with the other session modules, which every omp session loads. At load it registers one tool for each capability that explains itself, today the concept journal: it asks the `cratylus` on `PATH` for `cratylus concepts --explain` and registers `concept_journal` composed from that answer alone: its label and description from the explanation, a required `verb` among the explained verbs and every explained parameter with its descriptions and schema (each distinct schema under `anyOf` where verbs declare one name differently), read approval for a verb that reads and write approval for one that appends. A call runs `cratylus concepts <verb> …` in the session's directory, every value as one `--flag=value` word so a value led by `-` reaches the command as written, and returns its JSON output; a refusal is a tool error carrying the command's own message, and a positional led by `-`, which the command cannot take as a word of its own, is refused by the command. The extension holds no description, verb, parameter or rule of the journal, so a newer installed package changes the tool in the next session with the extension unchanged. The harness adapter port gains `capabilitySurface`, which forge's projection stages at the session scope.

  `cratylus install` takes `--home <dir>`, installing for that home in place of yours.

- 6d906e7: On omp, every turn of a launch whose decision rights decide meaning carries a note rendered from that right (0086, 0090): the meaning of the contexts it holds is its own, the approval of every one of their examples included; approval judges only whether an example expresses its concepts' meaning, so examples that do are approved as they stand in the turn they arrive, and a decision whose grounds it holds is taken in that turn. Every turn of a launch whose memory keeps the records as its source of truth under the honesty guardrail carries a note rendered from those values: where things stand is what the journal, the ledger and the reports record, and what they do not record is stated as unrecorded, never as a fact about the work. These hold what the agent's replies say by its own text.
- 68d0bf5: Typed handoffs bound on omp. Each agent declaration carries its deliverable schema as omp's own `output` and its assignment schema under `assignment`; no declaration lists `tools`, and the body ends with the agent's per-turn persistence protocol. Every agent is offered every verb of every capability. Every turn carries the assignment form of each agent that takes a typed one, and on every `task` call, in any session, each such item is checked with the schema package's own `checkAssignment` against its fenced `assignment` block; a misfit is warned of, naming the agent and each missing or ill-typed field, and the dispatch goes ahead. A session launched with `--agent` as such an agent checks its first prompt the same way. The extension appends the harness's own events through `cratylus lifecycle`: `dispatched`, `returned` (with tokens when reported), `verdict` from an assayer's deliverable and `reported` from a lead's, each transition derived from the task call and item ids.

  Capability fidelity. `HarnessAdapter` gains `nativeCapabilities`. Projection chooses for each runtime capability the harness's own facility, else the extension tool, else prose generated from the capability's own explanation (staged as `capabilities/<capability>.md` and carried by every agent), and reports the form as `capabilities`. `@cratylus/runtime` exports `WORK_PACKAGE`, `explain` and `Explanation` for it.

  A builder's assignment `examples` may be empty: a package sharing outputs owns no example.

- b05854f: Install no longer places a persona launch surface: no `omp-agent` launcher, no per-persona `omp.yml` `--config` overlay, no `cratylus-persona-badge.ts` module, and no persona command in `~/.local/bin`. A session is started as an agent only through the harness itself, `omp --agent <name>` (or `claude --agent <name>`). The install options `--link-persona-commands` and `--no-link-persona-commands`, and the question they answered, are removed; passing either is now an unknown-option error.

  An earlier install's launch surface is taken away: the next `cratylus install` prunes the launcher, overlays and badge modules its deploy manifest records, and unlinks each persona command recorded under `personaLinks` while it still points into the harness's home (one since pointed elsewhere is left and reported); `cratylus uninstall` removes them too.

  The modules composed for one agent (its guardrails and its copies of the session and isolation modules) are still placed under `~/.omp/agent/personas/<name>/extensions/`, which nothing loads without the retired overlay, so a per-agent guard does not judge an `omp --agent` session yet.

  **Breaking for `@cratylus/forge` consumers.** Removed: `HarnessAdapter.launcherFile`, `HarnessProjection.executable`, `SCOPE_DIR_TOKEN`, the omp adapter's `OMP_LAUNCHER_FILE`, `OMP_LAUNCHER_SCRIPT`, `OMP_OVERLAY_FILE`, `OMP_PERSONA_BADGE_MODULE`, `ompLaunchSurface`, `ompOverlayYaml` and `ompPersonaBadgeExtensions`, and from `deploy` `planPersonaCommands`, `placePersonaCommands`, `describePersonaCommands`, `describePersonaRemoval`, `personaLauncherOf`, `PERSONA_BIN_REL` and their types. `removePersonaCommands({ home, harnessDir, dry })` now takes only the recorded links. `InstallCmdOpts.linkPersonaCommands` and `pathEnv`, and `InstallPrompts.linkCommands`, are removed.

- 77709cf: Agents are judged in real use, and nothing refuses their acts for how they behave (decisions 0142, 0145).

  - Canon: the `descend` and `past-objective` guards, `guarded()` and the plugin's `guards` dir are removed; the architect's elevation and stopping rule are plain values held by its own text. The `handoffs` factor is removed, so no agent is limited in whom it dispatches. Every role's evaluation is the one value `in-use` (its behaviour is evaluated in real use, by the operator working with it); `behavioral-examples`, `held-out`, `never-assertions` and `rubric` are removed. A persona that widens its reach is composed silently; one that weakens or removes a guardrail, or takes from a set other than its reach, is composed with a `CompositionWarning`. Malformed personas are still refused.
  - Forge (omp): declarations carry `spawns: "*"` and the extension refuses no spawn. A dispatch or launch whose assignment misfits is shown the agent's form and warned, and goes ahead; the lead's and builder's cut-state checks and a dispatch from `eval` code are warnings. The readback gate, the guards and their in-process model judge (`completeSimple`) are removed, as is the forced `schemaMode: "strict"`; a session hook's worker is fired once and its stdout read as its verdict. Projection no longer closes a practice over dispatch, and the tree no longer reports `guards`. `HarnessAdapter.nativeAgents`, `ComposedGuard` and the live omp scenario runner (`createOmpAgentScenarioRunner`) are removed.
  - Schema: `GuardCell`, `GuardJudge`, `Layout.guards` and `Agent.dispatches` are removed; `checkAssignment` reports its finding as `problem` (was `reason`).

- 28ac76d: The runtime ships a third capability, `workPackage`: `cratylus workPackage <verb> --cut <context>/<name>` slices a cut into work packages and hands them out. `submit` and `update` record a package's outputs, concepts, dependencies and needed outputs, refusing an output another package owns, a concept the cut's visible examples do not name, an unknown dependency and a needed output no dependency owns. `levels` computes the dependency graph's levels with `@dagrejs/graphlib` and names the packages of any cycle instead. `dispatch` hands out the lowest unfinished level a whole level at a time and refuses when nothing is ready, when a concept is unserved or when any example has no owner, naming it; `finish` marks a package finished. `inventory` and `assignment` give every visible example its one owner. `commit` reads a builder's paths literally, never as globs, commits them only when every file they would commit lies within its package's outputs, and keeps them in the package's `history`. `check` records a whole-check run as its own round and flags a round that resolves none of the previous run's failures; `run` records an agent run with its role and tokens; `efficiency` reads the figures, and `record` appends them to the concept journal. Each cut's log lives under the repository's git common directory, shared by its worktrees and never tracked.

  The capability explains itself as `work package` (`cratylus workPackage --explain`), so omp offers it as the tool `work_package` through the cratylus extension, its reading verbs alone to a read-only agent.

  The concept journal gains the entry kind `efficiency`, and `cratylus concepts state` gives each context an `efficiency` field: each of its cuts with the figures last recorded for it and when, explained in the `reading` legend.

  `@cratylus/canon`'s `RUNTIME_CAPABILITIES` gains `workPackage`.

### Patch Changes

- 14ac18b: On omp the cratylus module offers the work package capability as an essential tool (`loadMode: "essential"`), its whole explanation in every turn's tool list, rather than an `xd://` device whose prompt line is its purpose cut at 200 characters, without its `when` or verbs. That line ended before where the cut stands, so an agent asked where its cut stands never met `state`, the verb that works it out afresh from the ledger. The concept journal stays a device. `OMP_ESSENTIAL_CAPABILITIES` names the capabilities offered whole.
- Updated dependencies [20b730f]
- Updated dependencies [4b34740]
- Updated dependencies [19e525c]
- Updated dependencies [96c2945]
- Updated dependencies [a4fb154]
- Updated dependencies [50f14f9]
- Updated dependencies [9f480ca]
- Updated dependencies [9564ae9]
- Updated dependencies [dd09a53]
- Updated dependencies [9687df6]
- Updated dependencies [68d0bf5]
- Updated dependencies [ebe2aa5]
- Updated dependencies [f880363]
- Updated dependencies [20c9c98]
- Updated dependencies [81758a4]
- Updated dependencies [b9e0ce8]
- Updated dependencies [77709cf]
- Updated dependencies [dd4690d]
- Updated dependencies [28ac76d]
  - @cratylus/schema@0.10.0
  - @cratylus/runtime@0.11.0

## 0.14.5

### Patch Changes

- Updated dependencies [7c7354d]
  - @cratylus/runtime@0.10.0

## 0.14.4

### Patch Changes

- Updated dependencies [9482980]
  - @cratylus/schema@0.9.1

## 0.14.3

### Patch Changes

- 355dd97: `install`, `uninstall` and `deploy` now place and remove Claude Code's files where Claude Code reads them. Claude Code reads its settings, agents, skills and hooks from `$CLAUDE_CONFIG_DIR` when that is set, and from `~/.claude` otherwise; cratylus put them under `~/.claude` whatever the environment, so with the variable set a session ran whatever hooks and status line sat in the real home, not the deployed ones. Given no `--home`, a run for Claude Code now uses `$CLAUDE_CONFIG_DIR` when it is set and not empty, and `~/.claude` otherwise. A `--home` given still means `<home>/.claude`, and omp is unchanged.

  Every command the Claude Code adapter writes into `settings.json` (the guard hook commands, the persona status line, and the hook that prints a persona's skills into a `--agent` session) now resolves that directory when Claude Code runs it, the way Claude Code does: `$CLAUDE_CONFIG_DIR` when set, else `$HOME/.claude`. The size of the skills hook, which `install` weighs against the cap on what one hook may print, is that of the directory the hook will print. The variable's name is declared on the Claude Code adapter beside its `home` (`HarnessAdapter.homeEnv`), and the deploy engine reads it from there.

  A host installed before this change uninstalls as before: uninstall removes the hook commands and status line its deploy record holds, as they were written.

  Running `install` again over a host installed before this change converges: the status line command that host's deploy record says install placed is install's own, and becomes the current worker command in place, over the same host command if it wrapped one, where it used to be taken for the host's and wrapped, leaving a command that failed once uninstall removed the worker.

- 4c997d5: The implementer now starts in a git worktree of its own, cut from the tip of the bound plan's line, where its session used to begin in the operator's main checkout.

  `@cratylus/schema`'s `Agent` gains the optional `isolation?: 'worktree'`, carried on the identity face beside `holds` and `dispatches`, and `Practice` gains the optional `hooks`, the hook cells a practice registers beyond the guards its agents' compositions bind.

  `@cratylus/canon`'s `RoleCell` may state `isolation`, `holds` copies it to every holder of the role (a persona cannot state it), and only the implementer role does. The vocabulary gains `worktree.create`, the moment a worktree is made for an agent, and a new hook cell, `line-worktree`, is bound to it: while a plan is bound it creates the requested worktree on a new branch cut from the tip of that plan's line, which it asks the host `cratylus plan show` for and names nowhere itself; with no plan bound it creates the worktree as Claude Code would, from origin's default branch or, where the host's `worktree.baseRef` is `head`, from HEAD. A creation it cannot make, including one made while the runtime cannot say whether a plan is bound, exits non-zero with no path and no worktree, and never falls back to the main checkout. Worktrees it creates are kept on removal. Every practice that places the implementer lists the cell, so every install that places the implementer places it and uninstall removes its registration with the rest.

  `@cratylus/forge`'s `HarnessAdapter` gains the required `startsInWorktree`: claude answers yes, emits `isolation: worktree` in the front matter of an agent declaring it and nothing for one that does not, and binds `worktree.create` to `WorktreeCreate`; omp answers no, since its agent definition has no field that isolates an agent and it fires no worktree-creation event, so it emits nothing and projection warns once per declaring agent. Projection also warns, once per moment, of a hook bound to a moment the harness does not fire, and no longer stages the worker of a hook none of whose moments it fires, where it used to stage the file with no registration beside it. A chosen practice's `hooks` are registered with the plumbing.

- bb861f0: On omp a dispatch of the implementer is now an isolated task, so the implementer builds in an isolated copy of the dispatcher's checkout and no longer writes the main checkout. The copy is still cut from the dispatcher's HEAD and not from the plan's line, so the implementer is still not started in a worktree off the line, and the projection warns of that, in words that now say what it does get.

  `@cratylus/forge`'s `HarnessAdapter` gains the optional `dispatchIsolation`, a harness's isolation of a dispatched agent where its agent definition has no field for one: the host config files, the scalar settings the host must hold, and what the isolation still lacks. omp declares it as `task.isolation.enabled: true`, `apply: false` and `merge: branch`. omp emits a `cratylus-isolation.ts` extension in the session scope and in each persona's, whose `tool_call` handler sets `isolated: true` on every spawn of an agent declaring a worktree, in a batch or a flat call, and on nothing else. Install sets the three settings in omp's `config.yml` by editing its lines, replacing a value the host held and recording the edit so that uninstall puts the file back byte for byte, and says in its summary what is not realized. A config it cannot edit safely is left as it is, with the lines to write by hand. `ProjectedTree` gains `unisolated`, the agents that declare a worktree the harness cannot start.

  Measured on omp 18.4.9: a `tool_call` handler can revise a task's input, `task.isolation.apply: false` keeps the copy's changes out of the dispatcher's checkout (its `git status` is unchanged), and the copy is cut from the dispatcher's checkout as it stands, with no ref to give. The settings are the host's, so they hold for the isolated tasks you dispatch yourself as well: their changes are kept as the branch `omp/task/<id>`, not applied.

- b3113a8: A runtime config cratylus cannot read is no longer replaced unread. `cratylus install` (its `--dry-run` too) and `cratylus deploy`, when the runtime config they would write (`$AGENT_RUNTIME_CONFIG`, else `~/.cratylus.json`) exists and is not valid JSON or not a JSON object, used to read it as empty and rewrite it whole, losing the host's bytes without a word. They now refuse before anything is placed, with one line, `cratylus install: <file> <what is wrong>; repair the file or move it away, then run cratylus install again` (`deploy` in its own name), exit 1 and nothing written anywhere. `cratylus uninstall`, which already left such a file unread, now names it among what it left, and why. A missing config and a readable one behave as before.
- Updated dependencies [2d5649c]
- Updated dependencies [4c997d5]
- Updated dependencies [eeb334b]
- Updated dependencies [f95d1f9]
  - @cratylus/runtime@0.9.4
  - @cratylus/schema@0.9.0

## 0.14.2

### Patch Changes

- 2a51381: `cratylus eventTap install` now taps Claude Code's act events. The claude stanza of the host runtime config carries each act's native binding beside its names, `harnesses.claude.acts`: `operator.consult.pre` is `PreToolUse` matching `AskUserQuestion`, and `subagent.dispatch.pre` is `PreToolUse` matching `Agent|SendMessage`, taken from the claude adapter as the projection binds them. Deploy emits them from a new optional `HarnessAdapter.nativeActs`. The runtime reads them with `nativeActsOf`, installs a matcher-narrowed `PreToolUse` entry for such an event, keeps foreign entries, and reads a capture back as the act it was. Before, the tap refused both events as ones Claude Code fires no event for. A stanza an earlier deploy wrote, names only, still reads, and its act events are skipped as before; deploy again to tap them.
- 40d159e: A runtime config the host wrote before install keeps its content. `cratylus install` and `cratylus deploy` used to replace an existing `~/.cratylus.json` (or `$AGENT_RUNTIME_CONFIG`) whole, so a key of the host's own, such as `{"x":1}` or a capability's configuration the corpus does not write (`configuration.mine`), was gone after the run, and the uninstall of the last harness then deleted the file. Every deploy now writes only cratylus's parts of the file, the event vocabulary, the configuration of each capability the corpus configures, and its harness's stanza, and carries every other key as it found it, recording in the deploy manifest (`runtimeConfig`) a digest of each part it wrote. `cratylus uninstall` takes out only those parts, and only while each is still what was written: this harness's stanza, and with the last installed harness's the vocabulary and the capability configuration. A part the host changed since install, such as an edited `configuration.plan` or a vocabulary with an event of the host's added, stays and is named in what was left, as does every key the host placed. The file goes only when nothing else is left in it. A harness deployed before the record was kept leaves all its parts, named, since a change by the host cannot be ruled out; `cratylus install --harness <h>` writes the record. Two harnesses sharing the file each take out only their own stanza, as before.
- 8a3227d: `cratylus install` no longer lists or accepts `--plugin <pkg>`, a flag the command took and never acted on; it now refuses it as an option install does not take. Another corpus is installed by naming it in a `cratylus.config.ts`. In a directory whose `cratylus.config.ts` cannot be loaded (the file `cratylus init` writes, before its package is installed, or one that does not parse), install ends with one `cratylus install: <what is wrong>; <what to do>` line, exit 1 and nothing written, where it used to end in a stack trace.
- 4386211: An omp persona started by name now begins on the model its role routes to, as a dispatched holder of that role does: the launcher reads the `model` list from the definition it already reads and starts omp on the roles of it that the host's `modelRoles` maps, falling back from the held role to the default role. Where the definition routes nothing or the host maps none of its roles omp still chooses its own model, and a `--model` given on the launch command line wins.
- 0fa76f9: The persona badge on omp no longer throws at launch on an omp before 18.3.2, which has no `ctx.agent`: it shows the badge where omp's `ctx.mode` still says the session is the interactive terminal host, and where nothing can tell, it says once, in one line, why it shows none. Where the host's `statusLine` is an alias to a mapping written elsewhere and that mapping hides the status row (`showHookStatus: false`) with no `status` segment listed, the badge, which used to show nowhere, is also set in a widget beneath the editor; where the row is shown or `status` is listed it still appears once, in the status line. A subagent's session still gets no badge on any surface.
- dcf26db: The runtime config now follows the home a run is given. `cratylus deploy --scope user --home <dir>` writes `<dir>/.cratylus.json` and no longer writes the operator's own `~/.cratylus.json`. `cratylus install` writes it under its home, and `cratylus uninstall` takes the harness's stanza from its home's file and leaves the operator's `~/.cratylus.json` alone; before, uninstall edited or deleted the process home's file whatever home it was given. `$AGENT_RUNTIME_CONFIG` still wins wherever it is set. A project-scope deploy, and a run given no home, keep the process's home. The runtime's own reading is unchanged. `runtimeConfigTarget` takes the home as a second argument, and `emitRuntimeConfig` takes it as `home`.
- Updated dependencies [0742c59]
- Updated dependencies [2a51381]
  - @cratylus/runtime@0.9.3

## 0.14.1

### Patch Changes

- be25412: The package READMEs are rewritten for the author of a corpus or of a harness adapter, from the tree as it stands. Each says what its package is for and how its own surface is used, and links to `ARCHITECTURE.md` for what every package is for and to the `cratylus` README for what a consumer does. The forge README drops the install, launch, badge and uninstall detail the `cratylus` README holds and keeps the pipeline, the harness adapter port, the deploy placement table and the library surface. The schema README now spells a dimension's `repertoire` (its example said `kind`), names the `@cratylus/schema/hook` exports as they are, and covers the plugin declaration. The canon README no longer says canon takes `defineAgentPlugin` from forge, and describes the architect, planner, implementer, assayer and integrator agents as the generic holders of their roles and mav, nico and kino as personas over the architect role. No behaviour changes.
- b3cb992: The comment in the omp guard module about the judge's deadline now states the rubric and payload sizes as they are (the rubrics are about 2 KB, and every worker caps what it sends at 12 KB) instead of a rubric cut to 14 KB. No behaviour changes.
- Updated dependencies [be25412]
  - @cratylus/runtime@0.9.2
  - @cratylus/schema@0.8.1

## 0.14.0

### Minor Changes

- 1e5fd22: `cratylus install` offers practices where it offered optional personas. `--practices <name,…>` names the practices to install and `--all` installs every one; on a terminal with neither, install asks one multiselect of the declared practices, each with its description, preselecting the ones already installed here (on a fresh host, the corpus's preselected `cdd`), and `--yes` takes that preselection. With no terminal on stdin and stdout and neither flag, install refuses before writing anything and names `--practices` and `--all`, under `--yes` and over an existing install too; it used to place the whole corpus. An empty choice is refused, saying that removing everything is `cratylus uninstall`, and `projectPluginSet` refuses `practices: []` instead of rendering every cell (absent still renders every cell). A practice installed before and not chosen now is removed with the agents, skills, hooks and persona commands no chosen practice still carries, and the chosen practices are recorded in the deploy manifest for the next run to preselect. The persona decision is retired: `--personas`, `Agent.optional`, `ProjectOpts.omitAgents` and `ProjectedTree.optionalAgents` are gone, and `kino` and `nico` are installed with their practices, `film-production` and `corpus-authoring`.
- 57fd456: A practice: a way of working a corpus offers as one installable choice, with the agents, skills and hooks that carry it. The schema gains `Practice`, `Plumbing`, `AgentPlugin.practices` and `AgentPlugin.plumbing`, and `Agent.dispatches`, the roles an agent hands work to. Canon's role cells state the roles their holders dispatch, and canon declares `cdd` (preselected), `corpus-authoring`, `film-production` and `carry-on`, with the event tap and the drift notice as plumbing. Forge projection takes `practices` to render; absent, every cell renders as before, and given names it renders only what they place, refusing a set not closed under skill composition and agent dispatch. `ProjectedTree.practices` reports the declared practices for an install to offer.

### Patch Changes

- 526ccc2: `cratylus --help` lists the consumer's commands first, `install` then `uninstall`, then the capabilities, then the corpus author's commands (`init`, `add`, `compose`, `project`, `optimize`, `deploy`, `explain`, `catalog`) in a group of their own, `Corpus authoring:`. The README follows the same order. `@cratylus/forge/cli`'s `projectorCommands` returns `{ consumer, author }` — the commands each audience uses — in place of one list.
- Updated dependencies [1e5fd22]
- Updated dependencies [57fd456]
- Updated dependencies [f0b8693]
  - @cratylus/schema@0.8.0
  - @cratylus/runtime@0.9.1

## 0.13.0

### Minor Changes

- d041f73: `cratylus` is one program, and its help lists every command and every capability

  `cratylus --help` lists `init`, `add`, `compose`, `project`, `optimize`, `install`, `uninstall`, `deploy`, `explain` and `catalog` with `eventTap`, `design`, `plan` and `note`, each with a one-line summary, and `cratylus <command> --help` lists a command's flags with their defaults and choices. `cratylus` with no command prints that help on stderr and exits 1. `--version` and `-v` print the version of the `cratylus` package.

  A word the program does not know is refused on one stderr line, `cratylus <command>: <what went wrong>; <what to do>`, naming the word, the nearest match when one is close and the `--help` to read, with exit 1 and no stack trace: an unknown command (`cratylus frobnicate`), an unknown option (`install --harnes`, and `--versoin`, which used to exit 0 and print nothing), a value outside its choices, a missing required value, an argument too many. Under `deploy --check` a usage error exits with the check's no-verdict code, not drift. `deploy --kind`, `--scope` and `--harness` (and `--harness` of `project`, `install` and `uninstall`) are checked where they are parsed and name the allowed values, so `deploy --scope porject` no longer deploys to user scope; `optimize` requires `<source>` and `--plan` at parse time.

  A capability's failure carries the same prefix as every other command's: `cratylus plan assay: …`, where it was `cratylus: plan assay: …`. The program's own failure, which names no command, stays `cratylus: <message>`.

  A flag that would change nothing is refused on one line instead of being accepted and dropped: `deploy --scope project --home`, `deploy --from` with all three directory flags, a directory or `--assets` flag the chosen `--kind` never reads, and `--config`, `--verbose` and `--dry-run` with `--check`.

  A reader that closes the pipe ends any command quietly with its exit code: `cratylus project --verbose | head -1` no longer dies with an unhandled EPIPE.

  The refusal of a verb a capability does not declare has one home, `verbOf`, in the command line's wording: the verb, the capability's verbs and `cratylus <capability> --help`. Every dispatcher, `eventTap` included, throws that text when called as a library, byte for byte what the command line prints.

  The commands are documented once, in the `cratylus` README, and a test holds that reference to the help: it fails when a command or verb the help lists is missing, named twice, or named without being listed. `docs/cli/USAGE.md`, a proposal for the command surface, is deleted, so the `cratylus` README is the one reference. The forge README keeps the library material and links there; the canon README's consumer setup installs `cratylus` and imports `defineConfig` from it.

  `@cratylus/forge/cli` now exports `projectorCommands`, the projector's commands as Commander commands, in place of `runCli`; `@cratylus/runtime/main` exports `capabilityCommands` in place of `runCli`. `cac` and `picocolors` are no longer dependencies; `commander` is, of `cratylus` and `@cratylus/forge`.

- 42718fd: `install`, `uninstall` and `deploy` now speak in one register, and two of them are quiet by default.

  - A result goes to stdout. A failure is one stderr line, `cratylus <command>: <what went wrong>; <what to do>`, and exits non-zero. A warning is one stderr line, `cratylus <command>: warning: <message>`. The `✓`, `✗` and `!` markers, the `===` banners and the blank spacer lines are gone.
  - Colour marks only the prefix of a failure or warning, and is decided per stream: only when that stream is a terminal and `NO_COLOR` is unset. `CI` and `FORCE_COLOR` no longer put escape bytes into a pipe or a redirected stderr. The colour comes from `chalk`, imported by one module, `src/cli/style.ts`.
  - `deploy` and `uninstall` print a short summary with counts and the next step. The per-file lines are behind a new `--verbose`. What `uninstall` leaves because the host placed or changed it is still named by default.
  - A bare `--home` is noted once, not once per kind.
  - `install`'s preview and summary now name the runtime config it writes (`~/.cratylus.json`, or `$AGENT_RUNTIME_CONFIG`), and any other directory outside the harness's own it places files in.
  - A deploy refused because a placed shim cannot run is reported as the failure it is, on the failure line, not as a warning.
  - `uninstall` names, by default, what it takes back outside the harness directory: persona commands, the shared files under `~/.agents`, and the runtime config.
  - `deploy` refuses a render directory it reads that does not exist (the dirs its `--kind` reads, no others), instead of reading it as an empty tree and pruning what an earlier deploy placed. It also refuses an unknown `--kind`. `install` refuses an unknown `--harness` on one line.

- 4cd276d: `init`, `add`, `compose`, `project`, `explain`, `catalog` and `optimize` speak in the same register as `install`, `uninstall` and `deploy`, and the project commands stop failing in ways a consumer cannot act on.

  - `init` scaffolds a config that imports `defineConfig` from `cratylus`, not from `@cratylus/forge/config`, which a consumer does not have. The scaffold no longer says `forge`, and `init` prints what to install for the config to load: `npm i -D cratylus @cratylus/canon`.
  - A config that imports a package that is not installed fails every command that loads it, `compose`, `project`, `explain` and `catalog` among them, with one stderr line that names the package and the install command. `project` used to die with a 19-line stack trace. A config that does not parse is reported with its file, line and column and the instruction to fix the syntax there, rather than the parser's bare line. A config that extends nothing tells `compose`, `explain`, `catalog` and `project` alike to add a plugin with `cratylus add <package>`, instead of a corpus author's message from the resolver. A harness `project` does not know is reported the same way.
  - `project` writes to `.cratylus/<harness>` by default, the tree `deploy` reads, so `cratylus project` then `cratylus deploy` works. It was `.render`, which `deploy` refused. It prints one summary line and the next step; the `EMIT` line for every file is behind a new `--verbose`. When `--out` names another directory, the next step is `cratylus deploy --from <dir>`.
  - `compose` loses `--dry-run`, which did nothing but hide a stale note, and the note. `compose`, `explain` and `catalog` print their results with no header and no blank lines, one fact to a line; `compose` prints one resolved fragment per line. `explain` no longer prints its forward-seam notes, and an `[agent]` filter that matches nothing is a warning on stderr.
  - `catalog <agent> --corpus <dir>` fails, saying `<agent>` is not used with `--corpus`, instead of ignoring it. The same goes for an `<agent>` given where the corpus census is the fallback.
  - `optimize` failures are one stderr line each, and its written files are listed only under a new `--verbose`. The commands name themselves `cratylus`, not `forge`, in everything they print. `add` advises `cratylus compose` rather than the removed `--dry-run`.
  - No glyphs or colour in results. Colour marks only the prefix of a failure or warning, decided per stream.

### Patch Changes

- Updated dependencies [d969e08]
- Updated dependencies [d041f73]
- Updated dependencies [15a0b3a]
  - @cratylus/runtime@0.9.0

## 0.12.1

### Patch Changes

- 79e6f36: On omp a guard now judges a call only when the context says it is the main session. A subagent is judged by nothing and says nothing, as before; a context that carries no `agent` used to be judged against the persona's contract whichever session it came from, and is now judged by nothing, with one line to the operator naming the guard and saying it could not tell which session is running, so the call was not judged. The judge is sent the worker's payload alone as the user message, with no transcript label and no instruction line, because a purview payload is a contract and an act and not a transcript; the rubric carries the output format.

## 0.12.0

### Minor Changes

- d65e7db: `cratylus install` is a short guided run. It asks only what the operator must decide — which harness, which of the corpus's optional personas (an agent may declare `optional`; kino and nico do, and every other agent is always installed), whether to link the persona launch commands, and which model each held role routes to — shows what it will place before placing anything, places it once confirmed, and ends with a few lines saying what was done and what to do next. Each decision has a flag (`--harness`, `--personas <name,…|none>`, `--link-persona-commands` / `--no-link-persona-commands`, `--model-roles <role=model,…|default>`) and a decision given by flag is never asked; with every decision given, with `--yes`, or with no terminal, nothing is asked and nothing waits for a confirmation. `--dry-run` prints the preview and stops; `--verbose` prints the per-file detail the run used to print by default. What install places is exactly what the operator decided and exactly what `cratylus uninstall` removes: an optional persona not chosen is left out (and one installed before and not chosen now is removed, with its launch command), and a chosen omp `modelRoles` entry is recorded for uninstall like the ones it seeds.

  A model chosen at install is the host's from then on. On Claude Code the deploy manifest now lists, beside `agentModels`, the agents whose `model:` line is the host's (`hostModels`): a chosen line stays when the rendering moves even where it equals the rendered one, a line the host edits stands, and a line the host removes stays removed. A line cratylus rendered and nobody chose follows the rendering, and a manifest written before the list reads as it did. A role the host already routed is never asked and never changed. On omp the same holds of a `modelRoles` entry the operator chose, which the manifest lists as `hostRoutes`; the entry install seeded itself for a role nobody chose is not the host's, so a later install asks that role again and moves the entry to the answer, and an uninstall still removes exactly the lines install put there.

  Projection takes `omitAgents`, leaving named agents out of the render entirely, and reports the plugin set's `optionalAgents` and, per held role, the agents holding it (`roleHolders`). `runDeploy` takes `models` (agent name to a model value) on claude, and a `warn` sink for every warning it and its placers print; a non-empty `models` fails on omp, whose routes live in its own config. The `RoleRouting` port lists the built-in roles an operator may route to (`offered`). A host's `settings.json` is written back in the style it was found in, so an install and the uninstall after it return a compact file byte for byte.

### Patch Changes

- 2dd4cb1: A guard on omp now judges a message to a running agent as the dispatch it is. omp messages an agent with `write` to `agent://<id>`; the guard module handed the purview worker that as a `Write` and the judge saw the path alone, never the message. The envelope now spells it as `SendMessage`, the recipient in `agent` and the content in `message`; every other write and every edit is spelled as before.
- Updated dependencies [d65e7db]
  - @cratylus/schema@0.7.0

## 0.11.4

### Patch Changes

- e6b58b6: omp: the generated guard module judges nothing in a subagent session. A persona's guards bind its main session only; omp hands a spawned subagent its parent's extensions, and the module now returns before asking the judge, or printing any notice, when `ctx.agent.kind` is not `main`.
- Updated dependencies [a0e28a8]
  - @cratylus/runtime@0.8.1

## 0.11.3

### Patch Changes

- d3a9597: A guard's judge is now sent a smaller rubric and a bounded excerpt, so a judgement fits the time
  its harness allows a guard and a judge that is merely slow is no longer reported as one that could
  not run. The stance rubric is cut from 29 KB to under 14 KB, keeping its rules, boundary tests and
  output protocol; its rationale and measurements move to the hook source's comments. All three
  workers (turn end, pre-tool, purview) send at most 12000 bytes: a turn keeps its close and the
  operator message its tail, a dispatch or menu keeps both ends, each cut is marked, and a BLOCK's
  evidence is checked against what the judge was sent. No deadline and no cell timeout is raised.
  The omp bridge's deadline comments now carry the new measurement; its constants are unchanged.
- Updated dependencies [f4227d8]
  - @cratylus/runtime@0.8.0

## 0.11.2

### Patch Changes

- 64af893: On omp, a guard whose judge stopped answering now asks it again after a cooldown instead of staying dark for the rest of the session: once three consecutive calls miss their deadline the judge is skipped for two minutes, the first fire after that asks it once, an answer clears the outage and a miss starts a new cooldown. A guard also says so again when a later outage follows a recovery, even when the notice reads the same as the first. A call that was answered no longer counts a miss when its deadline timer later fires.

## 0.11.1

### Patch Changes

- Updated dependencies [5635979]
  - @cratylus/runtime@0.7.0

## 0.11.0

### Minor Changes

- 91a71f8: `cratylus install` now wraps a host's own Claude Code status line in the persona badge by default, so a persona's name and mark stay visible in the status line of its session wherever the host has one. The host's command becomes the badge worker's one argument: in a session that runs no persona its output reaches the status line byte for byte, and in a persona's session the badge and a space go in front of its first line. Every other `statusLine` key such as `padding` is kept, install prints what it changed and how the host's output is kept, and a second install changes no byte. The `--wrap-status-line` flag is removed; it no longer chooses anything.

  The host's original command is recorded in the deploy manifest (`DeployManifest.statusLine`: the `command` install placed, and the host's own, `null` where the host had none), and a wrapped status line found on a host installed before the record is recorded on the next install, so an uninstall can restore the host's line exactly. A `statusLine` that is not a `command` one is left as it is and install says that Claude Code rejects such a settings file and runs no status line, so no badge can show there until it is fixed.

  `ensureBadgeStatusLine` drops its `wrap` option and the `offer` state, and its result now carries `placed` and `host`.

  On omp, a host on a named preset other than `custom`, or with a layout of its own and no preset, has no `status` segment in its line, so the row omp prints beneath the editor is where the badge shows. Where such a host had turned that row off (`statusLine.showHookStatus: false`), the badge showed nowhere while install said it rendered beneath the line; install now turns that one value to `true`, changes no other byte, and says so. The same holds for a `custom` list install cannot extend and for a `statusLine` it cannot read at all (a flow mapping on one line or over several, a `preset` that is not a plain value, a file with no block mapping): the key is found as text and turned on there too. Only a `statusLine` that is an alias to a mapping written elsewhere keeps it out of reach, and install says the badge shows nowhere then. `ensureStatusSegment`'s result carries `hookRowShown` for it.

- 164b9bd: The codex adapter is removed: cratylus projects to Claude Code and omp only.

  `@cratylus/forge` drops `adapters/codex` (the `./adapters/codex` subpath and `codexHarnessAdapter`), and the registry's `HarnessName` is `'claude' | 'omp'`, so `--harness codex` on `project` and `deploy` is refused with the known harnesses named. The port op `HarnessAdapter.scopeOrientation`, which only codex implemented, is removed along with its projection branch. The degrade-and-warn members `preloadsSkills`, `scopes`, `unnarrowed` and `agentExt` stay on the port.

  `@cratylus/canon` rewords the one codex reference left in the stance-judge worker's comment; the regenerated `stance-judge.sh` differs in that comment alone.

- 8f1abc6: The scope-enrolled guards now judge on Claude Code, and only the agents that compose them. They fired from `settings.json` on every turn and exited at their scope gate, because the gate read only the `stance_scope` that omp's dispatcher supplies, so a Claude Code session was never judged and nothing said so.

  `@cratylus/schema` adds the projection facts `harness-persona-root` and `stance-manifest`, and `HookCell.binds`: the composition (a dimension and optionally one value's anchor) that makes a cell a guard and binds an agent to it. A cell without `binds` binds nobody.

  `@cratylus/forge` builds the stance manifest once, in `core/enrollment.ts`, and the projector stages it for every adapter that declares `scopedRel`. Each persona's manifest lists exactly the guards its composed agent includes, never every cell for every persona and never the drift notice, so omp's rendered manifests drop the `deploy-drift-notice` gate they used to carry. The claude adapter now declares `scopedRel`, placing a persona scope at `personas/<name>/` under `.claude`. `OMP_STANCE_MANIFEST` is now `STANCE_MANIFEST` in that module, and `install` logs the file as a stance manifest rather than as mechanism. A harness with no `scopedRel` cannot name the running agent, so projection warns once per guard and carries it as a steer, withholding its registration and workers. On omp, `tool.use.pre` now reaches its worker with the real `tool_name` (mapped from omp's `write`, `edit`, `task` and `ask`) instead of an empty one. `deploy` also stops dropping a cell's second matcher group on one event when it merges `settings.json`, which had left the stance dispatch guard and purview's every-tool group unregistered on a deployed host; an identical group is still added once.

  `@cratylus/canon` resolves the scope in all three guard workers as `stance_scope` when present, and otherwise as `<harness home>/<persona root>/<agent_type>` when the payload names an agent. A bare session and an agent with no manifest stay silent, and an `agent_type` that is not one directory name is refused. The turn-end worker now judges a subagent's own transcript (`agent_transcript_path`) rather than its parent's, and takes the closing message from the payload's `last_assistant_message`, because Claude Code fires Stop before that message reaches the transcript, so a turn that was only text went unjudged. Purview now reads the shared judge seam (`STANCE_EMIT_PAYLOAD`, `STANCE_VERDICT_FILE`) like its siblings; under its own `PURVIEW_` names the omp bridge got no payload back and it judged nothing there. The workers take the manifest path from the `stance-manifest` fact, and the regenerated `.sh` targets differ accordingly.

- 6469410: A Claude Code `--agent` main session now starts with the persona's composed skills, as a dispatched holder of the same position does. Claude preloads an agent definition's `skills` only for a subagent, so a persona launched by name (`claude --agent mav`) held none of them.

  Every projected agent that has skills now carries a `SessionStart` entry, in the same single `hooks:` block as any enforcing entries, on the sources `startup|clear|compact` (a resumed session already holds them). The entry holds one command per skill, in the agent's `skills` order. Each prints the line `Base directory for this skill: <dir>` and that skill's `SKILL.md` with its front matter stripped, read from `$HOME/.claude/skills/<name>` when the session starts. The hook does not fire when the agent is dispatched as a subagent, so no skill loads twice. A skill whose `SKILL.md` is absent is named under `## Required reading`, one stderr line names the agent and the skill, and the command still exits 0. An agent with no skills gets no entry. A project-level `.claude/skills/<name>` that shadows the user-level copy is not consulted.

  Each skill is its own command because Claude Code caps one hook's output at 10,000 characters and, over that, hands the model a 2,000-character preview and a file path instead: a single command printing mav's four-skill closure (25,603 characters) reached the model as that preview. The cap is measured per hook, so every body arrives whole. Claude runs an event's hooks in parallel, so the order the bodies reach the model in is not guaranteed to be the `skills` order (observed in one of four live runs); each skill is self-contained and names its own base directory.

  A skill whose output would exceed the cap is never trimmed and never printed. Projection weighs each skill an agent is given against the adapter's declared cap and, for one over it, warns once by name, size and cap, and its hook handler prints a `## Required reading` notice naming the skill in place of the body, so the Skill tool loads it on demand. The notice is a hook and not a section of the definition, so it reaches the `--agent` main session only: a dispatched holder of the same position has the skill preloaded (it stays in `skills`, at any size) and is never told to load it again.

  The hook prints each skill's directory, so the size depends on the host's home. `cratylus project` does not know it and counts `$HOME` as written, a lower bound; `cratylus install` weighs against the home it installs under, and its warning names that home. The largest shipped skill, `plan`, prints 9,953 characters with `$HOME` unexpanded, 47 under the cap, so a home path longer than 52 characters degrades it at install, with the warning, rather than silently at run time. `canon`'s `skill-hook-cap` gate prints every size against the cap. A home that differs at run time from the one installed under is not measured.

  `@cratylus/forge` adds `adapters/claude/persona-launch.ts` (`personaSkillCommand`, `personaSkillOutputSize`, `personaRequiredReadingCommand`, `PERSONA_LAUNCH_MATCHER`, `CLAUDE_HOOK_OUTPUT_CAP`, `PersonaSkillRoots`). The adapter port gains `HarnessAdapter.mainSessionSkillHook` (its `cap`, and the `size` of what the hook prints for a skill under a given host home), `AgentDefContext.oversizedSkills` and `ProjectOpts.hostHome`.

- 787d6c7: The persona badge now shows on Claude Code, and on omp it lands in the status line instead of beneath it. On Claude Code the badge is `<mark emoji> <name>` (the name alone for a persona with no mark, no color), in the status line of a session started with `--agent`, and never in a subagent's or a bare session's. `cratylus install` sets it as the status line where the host has none, through one worker that reads the running persona from the status line's own input (`agent.name`) and prints that persona's badge file, or nothing where none was placed. It needs `jq` and fails open without it.

  A status line the host already has is never replaced. Install leaves it byte-identical and prints one line offering `--wrap-status-line`; with that flag the command becomes the worker with the host's command as its one argument, the host's output keeps every byte and gains the badge in front of its first line, every other `statusLine` key such as `padding` is kept, and a second run wraps nothing twice. `--dry-run` writes nothing.

  On omp an extension's status renders inside the status line only where the host lists the `status` segment, and omp reads a segment list only under `statusLine.preset: custom`. Install now edits the config file omp reads (`config.yml`, else `config.yaml`) by the preset the host is on. With no preset set (a file with no `statusLine` included) it writes `preset: custom` with the default preset's own left segments plus `status`, its right segments and its segment options, so the line looks as before with the badge added, and keeps any layout key the host already wrote. On `preset: custom` it appends `status` after the last item of the host's `leftSegments` with no other byte changed, or writes omp's custom left list plus `status` where the host lists none. A host on any other named preset is left byte-identical and told the one addition that would show the badge. A shape it cannot extend is reported and left as it is.

  Where install leaves `status` in the live omp layout it also writes `statusLine.showHookStatus: false` unless the host set that key, so the badge shows once, inline, and not again on the row omp prints beneath the editor. The `status` segment draws every extension's status inline, so none is hidden. A host left on another named preset keeps that row and gets neither the segment nor the key.

  Install never activates a host's own layout. A host with no preset that wrote `leftSegments`, `rightSegments` or `segmentOptions` (ignored or only merged under omp's default preset, and made the whole line by `custom`) is left byte-identical and told what to write: the exact default-preset block that keeps its line and adds the badge, or its own layout made live. The advice replaces only the two lists, which are dormant; the host's own `segmentOptions` are live under every preset, so they are kept, with the default preset's options offered for any the host did not set. `preset: default` written out stays the host's named choice. The advice for a host on another named preset now says that `preset: custom` replaces that preset's layout and gives the whole block: exact lists for `default`, and for any other preset its own segments followed by `status`, and to write that preset's segment options. The host's `separator` setting applies under every preset, so the advice never asks for it.

  The persona-command prompt now says how many commands it will link and how many it will adopt, rather than counting both as one number.

  `@cratylus/forge` adds `HarnessAdapter.statusLine` (the Claude worker's file and the command that runs it) and `HarnessAdapter.statusSegment` (omp's config files, status segment, default layout and custom left list), the claude adapter's badge files and status-line worker in `launchSurface`, `deploy/status-line.ts` with `ensureBadgeStatusLine` and `ensureStatusSegment`, and `deploy/yaml-lines.ts`, the line helpers `model-roles.ts` and `status-line.ts` now share. `cratylus` adds the `install --wrap-status-line` flag.

- 406cd7d: A Claude Code agent definition now names the model tier of the role its agent holds, so a dispatched implementer no longer runs on whatever model its parent session uses, and a `claude --agent planner` session no longer runs on the account default. The definition carries `model: <tier>` right after its `description`: `sonnet` for an implementer, `opus` for a planner, assayer or architect. An agent holding any other role, or none, carries no `model` and runs on the session's model. Only a tier alias is emitted, never a model id or version, so the alias resolves to whatever Claude currently serves for that tier.

  The host's own choice outranks the definition. For a `--agent` main session it is `--model`. For a dispatched subagent it is `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` together with `CLAUDE_CODE_SUBAGENT_MODEL=<model>`; `CLAUDE_CODE_SUBAGENT_MODEL` alone leaves the definition's tier standing (observed on Claude Code 2.1.285).

  The table lives in the claude adapter alone, and canon names no tier. `roleRouting` stays absent on claude, since `install` seeds no claude config and the omp projection and install are unchanged. The `RoleRouting` doc on the adapter port no longer says an absent table means definitions carry no route: a harness may route by tier in its own definitions.

- 759518b: The event tap no longer pretends to attach to omp.

  `@cratylus/runtime`: `cratylus eventTap <verb>` now resolves which harness invoked it and refuses when that harness has no tap strategy. Only Claude Code has one today, so from an omp session every verb exits non-zero, names omp and Claude Code, and writes nothing. Before, `install` wrote `<cwd>/.claude/settings.json`, a file omp never reads, and `status` reported `attached: true` for a tap that captured nothing. The harness is read from the invoking environment, not the host config: the config holds one stanza per deployed harness, so on a host with both it cannot say which is calling. omp exports `OMPCODE` and also Claude Code's `CLAUDECODE`, so omp is tested first. A caller whose environment names no harness still gets Claude Code, as before. New exports from `@cratylus/runtime/capabilities/event-tap`: `EVENT_TAP_HARNESSES`, `hasEventTapStrategy`, `invokingHarness`; `EventTapDispatchOpts` gains `harness` and `env`.

  `@cratylus/forge`: `project` warns once when a corpus declares the `eventTap` capability and the target harness has no tap strategy, naming the skill, the capability and the harness and saying no events are captured there. The skill and its shim still ship as a declaration.

  `eventTap install` on Claude Code no longer drops events silently. The result's `events` lists only the events actually tapped, and any requested event Claude Code fires no native event for appears under `skipped`, each with its reason, and draws a stderr warning naming the event and Claude Code. When none of the requested events can be tapped, `install` refuses and writes nothing, instead of registering an empty hook block. `EventTapHostClaude.install` now returns the `EventTapInstall` report; `EventTapDispatchOpts` gains `warn`.

- 6e6986b: `cratylus install` can make each installed persona a command. `--link-persona-commands` links `~/.local/bin/<persona>` to the harness's launcher, so `planner -p 'hi'` starts a session as the planner persona: on omp through the generated `omp-agent`, and on Claude Code through a new `claude-agent` launcher that starts `claude --agent <persona>` and refuses a name that is no persona with one stderr line and exit 2. Without the flag, install prints one `would place` line per persona and says how to add them; on a terminal it asks first and answers no by default. It says when `~/.local/bin` is not on `PATH`.

  It never overwrites. A name taken by a regular file, by another program's link, or by the other harness's launcher is left as it is and reported as blocked with what is there. A link made by hand to the harness's own launcher, as the interim recipe made them, is adopted: recorded in `personaLinks`, reported as adopted, and never re-created. A persona has one command across harnesses: whichever install links a name first owns it, and the other harness's install reports it as blocked by the first harness's launcher without suffixing a name.

  `@cratylus/forge` adds `HarnessAdapter.launcherFile`, the claude adapter's `launchSurface` (one session-scoped `claude-agent`, staged and deployed like omp's launcher), and `deploy/persona-commands.ts` with `planPersonaCommands`, `placePersonaCommands`, `removePersonaCommands` and `personaLauncherOf`. The links an install placed or adopted are recorded as `personaLinks` in the deploy manifest, and removal takes exactly the recorded links that still resolve to the launcher. There is no `cratylus uninstall` verb yet.

- 7c7d49b: The prime principle is carried only by the cells whose laws apply it, no longer stamped on every projected cell.

  `AgentPlugin.preamble` is removed from `@cratylus/schema`, along with `ProjectOpts.preamble` and the plugin-wide stamping in `@cratylus/forge` (agent and skill projection, `resolveSkills`). A plugin that set `preamble:` must move the block onto the cells that need it. `Skill` gains an optional `preamble`, the same shape `Agent.preamble` already had, and projection emits it as the first section of that skill's SKILL.md.

  `@cratylus/canon` drops `preamble` from its plugin and sets `primePrinciple` on the ten skills that name concepts by anchor, optimal sign or cold decode: `create-skill`, `deliver`, `design`, `exemplify`, `formalize`, `introspect`, `materialize`, `plan`, `probe` and `signify`. The other six skills carry no `## Prime Principle`, and no agent does: each agent already carries cratylism once through its held role's engineering-principles, where it previously carried it twice. The stance-guardrail operator-slot filter now recognizes a skill body by its verb H1 over the fenced formal block instead of by `## Prime Principle`.

- 7f3e7fb: `cratylus install --harness claude` no longer overwrites the model a host chose for an agent. Claude Code sets a subagent's model in one place, the `model:` line of its definition, and every install used to write the tier back. The deploy manifest now records, per placed claude definition, the `model:` value it rendered (`agentModels`); a deployed definition whose `model:` line differs from that record keeps the host's line in the definition placed over it (a line the host removed stays removed, and one it added stays), every other line is replaced as before, and the install output names each agent whose model it kept. A root installed before the record existed has none: its definitions were written without a `model:` line, so a `model:` line found there is the host's and is kept, and a definition with none takes the rendered tier.

  Install also shows the roles as settable on Claude Code: one line per held role with its tier and the `model:` line that sets it, and the `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` with `CLAUDE_CODE_SUBAGENT_MODEL=<model>` override for every subagent.

  The new integrator role routes like the implementer's spec-bounded work: `model: sonnet` on Claude Code, and the built-in `@task` role on omp. omp's `modelRoles` entries stay the host's and are never changed.

- f4f59d8: `cratylus uninstall --harness <claude|omp>` removes from a harness what `install` placed there, and leaves what the host placed or changed. It removes every recorded file whose bytes still match the digest taken when it was written, the hook registrations install added, the `modelRoles` entries and status line layout it added to omp's `config.yml` (the file comes back byte for byte, your own entries included), the persona commands it placed or adopted, and this harness's stanza of the runtime config. Claude Code's status line goes back to your own command, byte for byte, or is dropped where install set it. The deploy manifest goes last. It prints two lists: what it removed, and what it left because the host placed or changed it, each with its reason: a placed file you edited, a file recorded before digests were kept, a hook entry that now also runs a command of yours, a status line you pointed elsewhere, a config line you rewrote (and only that line: the rest of the run install added still comes out, one line at a time, keeping the headers a line of yours sits under), a persona command you replaced, a file another harness's install still records. `--dry-run` runs every step and writes nothing. `--harness` is required, and an unreadable manifest is refused rather than read as empty.

  `@cratylus/forge` adds to the deploy manifest a `digests` map (the sha-256 of each file a deploy wrote, carried across runs that did not write it) and `hostEdits` (the lines install added to a host-owned text file, as a line diff, so the host's bytes around them are never recorded), with `digestWritten`, `nextDigests`, `noteHostEdit`, `lineHunks`, `undoHunks`, `placedFileState` and `restoreHostStatusLine`. `addModelRoles` and `ensureStatusSegment` return the `edit` they made. A host installed before this release has no digests, so its files are left by an uninstall until an install records them, and no record of its `config.yml` edits: uninstall names the file and leaves it, and a re-install adopts the `modelRoles` lines and `statusLine` block it finds there byte for byte as it would write them (`adopt` on `addModelRoles` and `ensureStatusSegment`), so the next uninstall takes them.

### Patch Changes

- b27e94e: A guard that lets a turn or a call through without a verdict now says so where the operator reads it, instead of passing as silently as a judged clean turn. The turn-end stance guard, the pre-tool stance guard and the purview guard each print a notice naming the guard and why it could not judge (no `jq`, no input, an unreadable transcript, a missing Target or manifest agent, a judge that fails or does not answer, an unparseable verdict, a block discarded because the span it cited is not in the turn or call, state it cannot write, an unexpected error, and each re-entry cap: no progress, a spent bypass, an identical call already denied once) and still exit 0, so nothing wedges. On Claude Code the notice is the hook's JSON `systemMessage`, the only form that harness shows the session; on omp it is a bare line, and the omp hook bridge now relays every such line, from either of its two passes and whatever the line opens with (it relayed only lines naming the stance guard and `DARK`, and dropped anything printed before the judge was asked), without ever failing the fire on it. A judged pass, an unenrolled scope and a call that carries nothing to judge stay silent. The notice builders use shell builtins only, so a worker running with nothing but `sh` and `cat` on its `PATH` can still speak.
- 13b8886: Every claim that cratylus reaches a harness beyond Claude Code and omp is removed, and the two it supports are described as they are.

  `cratylus` describes itself as projecting onto Claude Code and omp, not "any harness", and its README states the differences a user meets: 19 of the 31 canonical events have a native peer on Claude Code and 9 on omp, `eventTap` works on Claude Code only, and the persona badge, the launcher and `modelRoles` routing are omp's.

  `@cratylus/forge` documents `--harness claude|omp` on `deploy` as well as `project`, drops the `@iarna/toml` dependency whose only consumer was the removed codex adapter, and no longer calls omp "the third harness" or claims Cursor reads its neutral root.

- Updated dependencies [8f1abc6]
- Updated dependencies [759518b]
- Updated dependencies [7c7d49b]
  - @cratylus/schema@0.6.0
  - @cratylus/runtime@0.6.0

## 0.10.0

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

## 0.9.1

### Patch Changes

- Updated dependencies [67b10c4]
  - @cratylus/runtime@0.5.0

## 0.9.0

### Minor Changes

- eff81ef: The runtime ships four capabilities, built in, and nothing else

  `eventTap`, `design`, `plan` and `note` are the capabilities, each a module of the runtime and known when it is built. The runtime routes exactly these four, each to its own verb surface; nothing is discovered, registered or loaded, and nothing is scoped to a session. `memory` and `heartbeat` are no longer commands: `cratylus` hands any first word that is not one of the four to the projector. Every refusal the event tap raises now opens with `eventTap:` (`eventTap install:` and the like) rather than `event-tap:`.

  **Breaking for `@cratylus/runtime`.** The subpaths `./loader`, `./dispatch` and `./ports/memory` are removed, and with them `RuntimeHost`, `bootstrap`, `discoverConfigured`, `dispatch`, `parseArgs`, `verbsOf`, `MemoryStrategy`, `RuntimePlugin` and `defineRuntimePlugin`; the `heartbeat` port and capability are removed; `capabilities/event-tap` no longer exports `runtimePlugin`. `CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, and `SESSION_SCOPED` is removed. `runCli(argv)` takes no options. `RuntimeConfig` loses the provider keys `capabilities` and `resolveFrom`: a host config is live when it carries `events`, `harnesses` or `configuration`, and the provider keys in an existing `~/.cratylus.json` are ignored.

  **Breaking for `@cratylus/forge`.** `emitRuntimeConfig` and `runtimeConfigDocument` no longer take, write or carry over `capabilities` and `resolveFrom`, and `EmittedRuntimeConfig` loses both; a deploy drops them from an existing host config. `ResolvedSkill` loses `toolSection` and `skillDescription`; every projected skill's front-matter carries its `description`, and claude's carries its `trigger`. Projected SKILL.md bytes are unchanged.

  **Breaking for `@cratylus/schema`.** `SkillDeploy.deployAs` is removed.

  **Breaking for `@cratylus/canon`.** `RUNTIME_CAPABILITIES` is `['eventTap', 'design', 'plan', 'note']`, so a cell naming `heartbeat` no longer compiles.

- 85df8f7: The host runtime config keeps one stanza of native event names per harness

  `~/.cratylus.json` (or `$AGENT_RUNTIME_CONFIG`) held one flat map of native event names, so the last deploy won: deploying for Claude and then for omp left Claude reading omp's names. Native names now live in one stanza per harness, `harnesses.<harness>.native`. A deploy writes the corpus's parts (`events.vocabulary`, `configuration`) and its own harness's stanza, and leaves every other harness's stanza as it found it. The deploy log names the stanza it wrote.

  `@cratylus/runtime`: `nativeEventsOf(config, harness)` is the one reader of native names. It returns that harness's stanza, or throws a refusal naming `cratylus install --harness <harness>` and `cratylus deploy --harness <harness>`. `RuntimeConfig` gains `harnesses`, and `RuntimeEvents` loses `native`. `cratylus eventTap` asks for `claude`'s names through it.

  `@cratylus/forge`: `emitRuntimeConfig` and `runtimeConfigDocument` take the harness's name (`harness`, the adapter's `name`) with its `nativeEvents`, and the result carries the `stanza` written. `EmittedEvents` loses `native`, and `EmittedRuntimeConfig` gains `harnesses`.

  **Breaking.** The old flat shape is not read. On a host deployed before this change, `cratylus eventTap` refuses until you run `cratylus install --harness claude` or `cratylus deploy --harness claude` once.

- 978e1a7: Every projected runtime shim is one plain forwarder, and none needs a session

  `cratylus project` now emits the same `scripts/<capability>.mjs` for every
  capability on every harness: it passes its arguments to `cratylus <capability>`
  with the caller's environment and exits with that command's status. A shim no
  longer copies a harness's session variable into `$AGENT_SESSION_ID`, and the omp
  shim no longer exits `3` asking for `$AGENT_SESSION_ID` or
  `$AGENT_SESSION_ID_FROM`.

  **Breaking for `@cratylus/forge`.** `HarnessAdapter.sessionEnvVars` is removed,
  so an out-of-tree adapter drops the field. `emitRuntimeShim(skillDir, capability)`
  takes no session-variable list. `PlaceReport` loses `seeded` and `present`, which
  deploy initialized and never wrote.

### Patch Changes

- Updated dependencies [eff81ef]
- Updated dependencies [407ab9b]
- Updated dependencies [7a75e6d]
- Updated dependencies [85df8f7]
- Updated dependencies [0a0af25]
  - @cratylus/runtime@0.4.0
  - @cratylus/schema@0.4.0

## 0.8.0

### Minor Changes

- bcc1411: omp: the persona badge — the running persona's mark emoji and name in the status line

  `cratylus project --harness omp` now emits one `cratylus-persona-badge.ts` extension module per projected persona, placed in that persona's own `agent/personas/<name>/extensions/`. In a top-level interactive session it sets the status line to the persona's mark emoji and name, or the name alone for an agent with no provenance; a subagent and a headless session show nothing. The text is baked at projection, and no hue is carried because omp strips color from an extension's status text.

  **Breaking for out-of-tree `HarnessAdapter` implementers.** `launchSurface` now takes the composed agents, `launchSurface(agents: readonly Agent[])`, instead of their names, `launchSurface(agentNames: readonly string[])`. An implementation that only needs the names reads `agents.map((a) => a.name)`.

## 0.7.0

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

- 85ec0ce: An omp main session starts with its skills' bodies, as a dispatched subagent does

  `omp-agent <name>` used to append only `skill://<name>` references for the
  definition's `autoloadSkills`. It now asks omp for each, in listed order, with
  `omp read skill://<name>` run from the launch directory, and inlines the
  `SKILL.md` omp resolves without its front matter, so user and project roots and
  omp's own settings all apply. Each skill arrives as a `# Skill: <name>` section
  that opens with one line per shim, saying the CLI command its route runs as
  (`scripts/plan.mjs <verb>` runs as `cratylus plan <verb>`), in place of a base
  directory omp does not expose. A skill omp cannot resolve is named under
  `## Required reading` instead, and the launcher prints one `omp-agent:` line to
  stderr for each one. The launcher's doc now names the real size limit, the
  per-argument `MAX_ARG_STRLEN` of 128 KiB.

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

- 859d0fa: Every projected agent is given the closure of its skills over `composition`

  Projection now hands each adapter an agent's declared skills followed by every
  skill they transitively compose, breadth-first in each cell's declaration order,
  each name once. `skillClosure`, beside `resolveSkills`, computes it once in
  `projectPluginSet` against the set's resolved skills, so a later plugin's
  same-name cell changes it, a name no plugin ships is kept and not expanded, and a
  composition cycle terminates. Adapters render the list they are handed.

  `HarnessAdapter` gains the required `preloadsSkills`. omp says yes and emits
  `autoloadSkills` as before. claude says yes and now emits the subagent `skills`
  front-matter sequence, which Claude Code preloads. codex says no: its agent TOML
  has no such field, so no key is emitted, the closure ends
  `developer_instructions` as a `## Required reading` section, and projection
  warns once per agent given any skills.

  The claude agent front matter now quotes `description`, so a description holding
  `: ` no longer makes the front matter invalid YAML.

  The `Agent.skills` documentation no longer claims that claude has no equivalent.

### Patch Changes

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

- Updated dependencies [b34b1c5]
- Updated dependencies [fcf5db6]
- Updated dependencies [52c73fd]
- Updated dependencies [7b71bc8]
- Updated dependencies [36a0511]
- Updated dependencies [6f18d1c]
- Updated dependencies [c5bc3d9]
- Updated dependencies [bf103d9]
- Updated dependencies [eeab4cc]
- Updated dependencies [e2db96f]
- Updated dependencies [859d0fa]
- Updated dependencies [0dcbc9a]
- Updated dependencies [235f77d]
  - @cratylus/runtime@0.3.0
  - @cratylus/schema@0.3.0

## 0.6.0

### Minor Changes

- a6dc4ec: The omp adapter projects a per-persona stance manifest, and the deploy audit
  stops lying in both directions.

  The omp projection now emits `<scope>/stance/manifest.json` for every persona,
  keyed by the cell that owns each gate and carrying that cell's moments, so a
  second gated dimension is a second entry rather than a new field, a new file, or
  a line in any caller. The emitted extension derives its own scope directory from
  its placement and passes it in the envelope, so a worker resolves its own gate
  and the dispatcher learns nothing about who is enrolled.

  **Breaking.** The emitted bridge no longer returns early when the judge produces
  nothing. It writes the empty verdict file and fires the worker anyway, which
  reaches the worker's own `dark` announcement and forwards it once per session to
  agent and operator alike. Failing open is the correct enforcement posture;
  failing open silently is the bypass — measured at five hours of one session
  judged nothing while the endpoint behind `modelRoles.advisor` accepted
  connections and never answered.

  The judge deadline moves from 12 s to 22 s and its away-latch from the first
  timeout to three consecutive misses, cleared by any answer. The old budget came
  from a local judge answering in two seconds; re-measured against a cloud model,
  one 9 KB payload against the 29 KB rubric takes 9.3 s, so a healthy judge
  brushed the deadline and a single transient blacked out a whole session.

  Three placement defects in deploy are fixed. `renderedFiles` never enumerated
  the shared stage, so the audit reported the stance rubric as ours-and-retired
  and the prune borrowed that set as its candidates — an audit condemning the
  artifact it exists to protect. The same pass compared rendered bytes raw while
  the placer resolves `SCOPE_DIR_TOKEN` at write, leaving six persona overlays
  permanently and falsely stale. And both scoped placement and scoped audit walked
  a persona directory one level deep, silently dropping any nested artifact.

## 0.5.0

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

- a1944fc: An omp agent is ONE definition omp itself discovers, read back by ONE launcher

  `cratylus project --harness omp` projected each persona to `~/.agents/<name>/APPEND_SYSTEM.md` — a
  file omp reads only when a flag names it — plus a per-agent `omp-launch` script to name it. Two
  consequences, both silent:

  - **The composed agent could be launched and could not be DISPATCHED.** omp discovers user-level
    task agents from `~/.omp/agent/agents/*.md` and nowhere else, so a persona carried as a launch
    ARGUMENT was invisible to `task`. The same name meant an agent in one direction and nothing in
    the other.
  - **N agents shipped N byte-identical launchers.** Every `omp-launch` differed only in the
    directory it happened to sit in, so each one was a copy the deploy had to keep converging, and
    each new agent added another.

  Both close on the same artifact. The definition is now `~/.omp/agent/agents/<name>.md`: YAML
  front-matter carrying the `name` and `description` omp requires, and a body that IS the system
  prompt. Dispatched as a subagent, omp parses it natively. Launched as a MAIN session — for which
  omp has no `--agent` flag at all — the generic `~/.omp/agent/omp-agent` reads the same bytes.

  The launcher resolves the agent at RUN time, from `$1` or, when reached through a symlink named
  after the agent, from argv[0] itself (busybox-style, and it does not consume `$1`, so
  `mav --model x` passes the flag through). It splits the front-matter off, prepends the identity
  assertion omp's own base prompt would otherwise win, renders any `autoloadSkills` as required
  reading — omp honours that field ONLY for a spawned subagent, so without this one definition would
  mean two different things depending on how it was reached — and hands the result to
  `--append-system-prompt` as an argument. A definition that is not there is a named refusal and a
  nonzero exit, never a fall-through to a bare `omp` wearing the persona's name.

  **The description is now a quoted YAML scalar.** A plain one may not contain `: `, and `nico`'s
  description does ("its conceptual architecture and canon: dimension catalogs") — unquoted, the
  document is a scanner error omp survives only by falling back to a naive `key: value` line parser,
  warning once per discovery pass and invisible until a description grows something the fallback
  loses too.

  **Per-persona scopes moved in with the harness**, from `~/.agents/<name>/` to
  `~/.omp/agent/personas/<name>/`. What was left out there once the persona file moved was an
  `omp.yml` and a TypeScript module omp alone loads — harness-specific bytes in a harness-NEUTRAL
  root, and a directory the one launcher could only reach by hard-coding the harness home's own depth
  into shell. The scoping guarantee is unchanged and is still the whole point: nothing scans
  `personas/`, so a mechanism module there loads under that persona's own `--config` overlay and
  under no other, and a bare `omp` reads only the session root's own `extensions/`.

  Skills are untouched: still one copy at `~/.agents/skills/<name>`, which omp reads natively on
  every launch.

### Patch Changes

- 317ba47: The omp stance judge has a deadline of its own, and an absent one is asked once

  An unreachable judge does not fail — it **hangs**. `askJudge` awaited `completeSimple` with no
  bound, and omp kills an extension handler at 30 s, so a judge that had stopped answering cost
  every turn end the full budget and then surfaced as `Extension error: handler timed out` — which
  reads as the guard being broken rather than the judge being away.

  Found by a plain status check rather than by a test: launching a persona through `omp-launch`
  printed the extension error, and isolating it showed the worker returning in **30 ms** while a
  **one-word** prompt to the configured `advisor` role did not return in 20 s. The endpoint was
  down; the code had no way to say so.

  Two bounds, both on the fail-open path a judge that cannot answer belongs on:

  - **`JUDGE_TIMEOUT_MS = 12_000`** — a deadline well inside omp's 30 s handler kill. A healthy
    local judge answers this rubric in about two seconds, so the margin is wide enough that a
    slow answer is still heard, and a dead one no longer reaches the host's killer.
  - **`judgeAway`** — tripped when the deadline fires and read on every later turn. An endpoint
    that is away stays away; re-proving it on each turn end buys nothing and taxes the whole
    session. One timeout, not one per turn.

  Verified against a live down endpoint: the same launch that printed
  `handler timed out after 30000ms` now completes with no extension error and no refusal, the
  guard having correctly declined to judge what it could not reach.

- 848288e: The omp stance gate reads its verdict where the worker writes it, and fails open again

  The gate did not merely miss collapses on omp — it **refused every `ask` and every `task` call
  without judging one**, with an empty reason. `ExecResult` is `{stdout, stderr, code, killed}`;
  the emitted module read `r.exitCode`, which is not a member. `undefined === 127` is false and
  `undefined !== 0` is TRUE, so both guards inverted and every blocking registration returned
  `{block: true, reason: ""}` whatever the worker decided. Measured against the installed binary:
  `pi.exec("sh", ["-c", "exit 3"])` answers `{"stdout":"","stderr":"","code":3,"killed":false}`.

  The `127` line existed to prevent exactly this — its own comment names "a governance mechanism
  bricking the session it was supposed to govern" — and it was reading the same absent field, so
  the guard against the catastrophe _was_ the catastrophe. A persona whose `ask` and `task` are
  both bricked is unusable, which is how the deployed modules came to be deleted by hand from
  `.agents/<name>/extensions/`, leaving the whole gate dark on the harness.

  Four defects, one seam:

  - **the verdict is on STDOUT.** The workers speak the Claude hook contract — JSON on stdout and
    `exit 0` on every path, allow and deny alike. A nonzero `code` is a malfunction, never a
    refusal (`fail-open ∀error`), and the two verdict shapes (`permissionDecision: "deny"`,
    `decision: "block"`) are what a refusal looks like. Anything unparseable is silence.
  - **every worker-reading registration gets an envelope.** `OMP_PAYLOAD_EVENTS` held `agent_end`
    alone, on the argument that a `tool_result` "stays a bare fire rather than being handed a turn
    that is not one". A bare fire hands the worker an EMPTY stdin — the exact failure the previous
    changeset was written to fix. Measured: a registration with no envelope runs the worker with
    `read_bytes=0`, so the `ask`, `task` and subagent legs judged nothing while reading as coverage.
  - **the envelope names the tool the WORKER matches on.** `tool_name: "ask"` reaches the worker's
    `case` and falls through to its `*)` allow branch, so the pre-guard permitted every call it was
    installed to judge. omp's `task` arguments are `{context, tasks[]}` and the worker reads
    `.prompt`, so a dispatch also arrived with nothing judgeable — a pass indistinguishable from a
    considered verdict. Both are translated, because the worker's wire format is the contract and
    the shim is what writes it here.
  - **a finished dispatch IS a turn.** `subagent.end` lands on `tool_result`, whose event carries
    no message list. The prompt that launched the delegate plus the text it returned is exactly the
    pair the rubric judges.

  Verified against the live binary, driving the deployed module's own registered handlers: an
  in-remit `ask` menu and a dispatch-echo `task` both come back `{block: true, reason: "STANCE
GUARDRAIL (pre) — denied …"}` with the judge receiving the assembled menu and the normalized
  dispatch; a subagent result arrives as a `sendUserMessage` continuation. Fail-open holds on all
  three paths that previously refused: judge PASS, guard opted out, and worker absent each return
  no block, where the old form returned `{"block":true,"reason":""}`.

- 4e6e7aa: The omp shim hands the stance worker its payload, so `agent_end` judges the turn

  The stance guardrail has never judged an omp turn. It is deployed, opted in
  (`agentfactory.stanceGuard=true`), scoped to `mav` and `nico`, and registered on `agent_end` —
  and it was firing `sh stance-guardrail.sh` with no stdin. The workers are written to the Claude
  hook contract: a JSON envelope on stdin naming a JSONL transcript. `input="$(cat)"` read empty,
  the worker exited at its first guard, and every turn of every omp session reported nothing.
  A gate that is installed, enabled, and judging NOTHING is indistinguishable from a gate that
  finds no fault, which is how the agents' declared laws went unenforced without anyone noticing.

  `ExecOptions` is signal · timeout · cwd — there is no stdin — so the shim materializes the
  envelope itself: a temp dir per fire, the turn written as the transcript lines the worker's
  `jq` already parses, and the envelope arriving by redirect. Only the SHAPE is translated;
  the extraction semantics (whole turn since the last real user message, tool activity marked,
  text-only projection for the evidence check) stay in their one home inside the worker.

  The identity in the envelope is read from PLACEMENT — the module's own grandparent directory
  names the scope — so a persona copy reports that persona and the session root reports a name
  that matches no allowlist. No runtime identity check was added.

  omp takes no result from `agent_end`, so a verdict reaches the session by queueing a
  continuation, which is the same shape as refusing the stop. Delivery is bounded to a CHANGED
  verdict: `dark` says the judge is unreachable and keeps saying it, and re-opening the turn
  forever on an informational fact is a livelock. A block's reason carries a per-session count
  and the worker's no-progress detector turns a genuine repeat into a different notice, so a real
  block is never suppressed.

  Verified end to end on a live `mav` session: the judge received a correctly assembled
  `=== OPERATOR === / === AGENT ===` payload, a stub BLOCK produced
  `{"decision":"block",…}` through the evidence check, and an interactive session took the
  continuation (two `agent_end` fires). With the real judge the worker now reports
  `STANCE GUARDRAIL — DARK: the judge did not answer` instead of silence.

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

- 0cca8bc: A persona's overlay sets `personality: none` — the cell is the only voice

  omp's default prompt renders a personality block chosen by the `personality` setting
  (`default`, `friendly`, `pragmatic`, `none`). A composed persona already states its register
  completely: `formality` carries the prose contract, `audience-adaptation` sets density against
  the interlocutor, and `transparency` and `handoff` fix what a reply discloses and how it ends. A
  preset rendered beside those is a second, uncoordinated statement of the same thing — two homes
  for one concept, in the same prompt.

  `none` rather than a better-fitting preset, because **omp runs every subagent with `none`
  regardless**. Left at a preset, one definition means two different voices depending on whether it
  was launched as a main session or dispatched as a subagent — the exact defect that the single
  agent definition closes for identity and that the launcher's `autoloadSkills` rendering closes
  for required reading. Closing it on the register axis too is what makes a persona sound the same
  from either direction.

  The setting lands in the generated `--config` overlay and not in the agent cell, because it is
  genuinely a session setting rather than a dimension of the persona. Conflating the two is the
  category error this change exists to correct.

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

- 693a056: `turn.end` binds omp's `session_stop`, so the turn-end bound is a bound again

  `agent_end` is documented _"notification-only"_ and takes no result. A turn-end cell mapped there
  cannot REFUSE — the best the shim could do was queue a `sendUserMessage` continuation, which is a
  steer wearing a bound's name. `MODEL.md` calls that a degradation; nothing reported one, because
  the adapter believed the event was realizable.

  omp has the real thing and the adapter was not using it. `session_stop` is _"awaited before
  settle"_, and its result type is `{decision?: "block"; reason?: string}` whose own doc-comment
  reads **"Claude/Codex-compatible block decision"**. The event carries `messages`,
  `last_assistant_message`, `session_id`, and — decisively — **`stop_hook_active`**, the re-entry
  flag the workers read and which `agent_end` has no field for, so the guard's own loop-safety was
  dead on this harness.

  Measured against the installed binary: a handler returning `{decision: "block", reason}` re-opened
  the turn and fired again with `stop_hook_active=true`, exactly as the claude `Stop` contract does.
  Then end to end with the deployed worker and the real rubric on a `mav` overlay — the first
  `session_stop` blocked, omp re-opened the turn, the agent re-assumed the stance, and the second
  fire settled.

  Also here:

  - **Two refusal shapes, one table.** A tool wrapper reads `{block, reason}`; the stop pass reads
    `{decision: "block", reason}`. Emitting either at the other site is silently ignored — a gate
    that returns and refuses nothing. `OMP_REFUSAL_SHAPE` maps each blocking event to its spelling
    and replaces `OMP_BLOCKING_EVENTS`, whose keys were the same list in a second place.
  - **`subagent.end` keeps the continuation channel**, because `session_stop` never fires for
    subagents (`agent-session.ts`: `if (this.#agentKind === "sub" || …) return false`) and
    `tool_result` takes no verdict.
  - **The emitted module imports `ExtensionAPI`, not `HookAPI`.** omp's `docs/hooks.md` states the
    package root does not re-export `HookAPI`. Type-only, so the wrong name was erased before it
    could throw; it would have failed the first person to typecheck an emitted module.

- Updated dependencies [b0bc847]
- Updated dependencies [e2b2263]
- Updated dependencies [415a112]
  - @cratylus/schema@0.2.0

## 0.4.1

### Patch Changes

- 805d19b: omp launcher resolves its own path through symlinks

  `omp-launch` computed `dirname "$0"` and passed `--config <that dir>/omp.yml`.
  Linked into a `PATH` dir - the one way an operator runs a persona by name - `$0`
  is the link, and omp refused to start: `Config overlay not found:
~/.local/bin/omp.yml`. The script now walks `readlink` to the real file before
  resolving its directory, with hops capped so a link cycle fails instead of
  hanging.

## 0.4.0

### Minor Changes

- fee5ade: the omp persona is a launch spec under `~/.agents/`, not a profile

  **The profile carrier is withdrawn.** Projecting a persona into `~/.omp/profiles/<n>/agent/`
  carried identity in an ENVIRONMENT: an omp profile silos auth, MCP, model prefs, sessions and
  config, inheriting nothing from the default profile but keybindings. Measured — ten
  deploy-created profiles on one host held zero credential rows each and could not see that
  host's own MCP servers, and on another the persona's `mcp.json` was a byte-duplicate of a
  17-server org config, copied by hand because profile scope silos it.

  Identity is now the LAUNCH SPEC and environment stays the profile:

  | artifact         | destination                                     |
  | ---------------- | ----------------------------------------------- |
  | skills           | `~/.agents/skills/<skill>` (read natively)      |
  | face             | `~/.agents/<agent>/APPEND_SYSTEM.md`            |
  | overlay          | `~/.agents/<agent>/omp.yml`                     |
  | mechanism module | `~/.agents/<agent>/extensions/<bin>-session.ts` |
  | session module   | `~/.omp/agent/extensions/<bin>-session.ts`      |
  | launcher         | `~/.agents/<agent>/omp-launch` (0755)           |

  `~/.agents/` is not cratylus's invention: omp reads it through a vendor-neutral `.agent[s]`
  provider, and Cursor reads `~/.agents/skills/` too. So skills land ONCE instead of being fanned
  into every profile scope, and `omp --profile work` goes back to meaning what it says.

  **Two runtime defects in the emitted mechanism, both caught by running the real binary.** The
  module called `pi.exec(cmd, { shell: true })`, but `HookAPI.exec(command, args, options?)`
  requires `args` and spreads it — so every registration in every module threw at load; it now
  calls `pi.exec("sh", ["-c", cmd])`. And a missing worker exited 127, which the blocking branch
  read as a refusal, so `ask` and `task` were blocked with `No such file` as the reason; 127 now
  fails open, as the cells themselves specify.

  Port changes, breaking for anyone implementing `HarnessAdapter` outside this package:
  `enforcingRel` is now **`scopedRel`** (it places modules, overlays and launchers),
  `HarnessProjection` gained `executable?`, and `skillRel` returns a single destination for omp.

  **Deploy no longer seeds memory sidecars.** The canon's memory cells are gone, so
  `SEMANTIC.md` / `PROCEDURAL.md` / `EPISODIC.jsonl` are no longer written into `~/.agents/<name>/`.
  Files a previous deploy already seeded are LEFT IN PLACE — deploy never recorded them in its
  prune manifest, deliberately, and an operator's stored memory is not ours to delete.

- ca1b9aa: omp deploys its mechanism, and its skills land where omp reads them

  Three defects on one seam, all measured on hosts running the canon under omp.

  **No mechanism reached an omp host.** `project` branched on `HarnessAdapter.hooks` alone,
  so a harness whose hook surface is a program rather than a config file looked like a
  harness with no surface: all five scope-activated cells (stance gate, its pre-gate, the
  deploy-drift notice, the memory-consolidation nudge, the resume notice) were warned about
  and dropped. The port gains `scopeActivatedSurface(hooks, agentNames)` beside `hooks()` —
  `hooks()` keeps meaning "a settings fragment a host merges" — and omp realizes it as one
  extension module per scope: the session root plus every projected agent's profile, because
  its native config root is profile-scoped. `enforcingRel(file, scope)` is the destination
  map deploy asks, and scoped artifacts stage under `enforcing/<scope>/` in the render tree.

  **Skills were deployed to a path omp never scans.** The placer used the render tree's own
  staging layout (`skills/<name>`) as every harness's destination; omp's native provider
  reads `<agent-dir>/skills`, profile-scoped. `HarnessAdapter.skillRel(name, agents)` is now
  required and PLURAL, and the placer, the audit and `deploy --check` all ask it.

  **The runtime shim asserted a claude bridge inside every harness's projection.**
  `sessionEnvVars` is now an adapter fact; the emitter takes it and names no vendor. omp
  declares `[]` — it sets no session variable for a child process — so its shim refuses with
  exit 3 naming `$AGENT_SESSION_ID` / `$AGENT_SESSION_ID_FROM` instead of running
  sessionless, which is what the phantom-sibling lock failures were made of.

  `deploy --check` also passed only `agentExt`, so it audited claude's destinations on every
  harness; it now passes the whole layout. The claude and codex projections are byte-identical
  across this change.

  BREAKING for anyone implementing `HarnessAdapter` outside this package: `skillRel` and
  `sessionEnvVars` are required members, and `runtimeShimContent` / `emitRuntimeShim` take
  the harness's session-variable list rather than defaulting to claude's.

- 844811e: the canon ships two agents, and both inherit the harness's memory

  The roster is `mav` and `nico`. `arch-doc-writer`, `boz`, `developer`, `investigator`,
  `planner`, `principal-engineer-reviewer`, `principal-ic` and `tester` are deleted — not
  deprecated, not moved behind a flag.

  Both survivors declare `memory: null`, the explicit omit-to-inherit sentinel: the dimension is
  OMITTED from the projected face, so the agent has whatever memory its harness provides. The
  corpus used to declare `long-term-memory ⟨episodic · semantic · procedural⟩` and fund it with
  the `wake` and `dream` cells; those cells are retired, and a host with a real backend does this
  better than a projected claim. `dimensions/memory/*` stays on disk as an unreferenced axis
  library — four of its five fragments already were.

  Consumers of the published corpus lose eight agent definitions. The retired faces and their
  launch specs ARE swept from a host on the next `cratylus deploy` — but only because this
  release also fixes the prune: its containment guard took ONE root, and omp's destinations are
  `../.agents/…`, a sibling of the harness home, so every record resolved outside that root and
  was silently skipped. Measured on a sandbox host — ten projected personas, redeployed from a
  two-agent corpus, kept all ten faces, all ten launch specs and every retired skill, and the
  deploy reported success. `applyPrune` now takes the neutral root as a second entitled root, and
  attribution is still by manifest record, so a file this tool never wrote is untouchable in
  either root.

## 0.3.0

### Minor Changes

- d31a769: omp is a harness: an agent can now BE a declared being on it

  `cratylus project --harness omp` and `cratylus deploy --harness omp` land a
  projected persona at `~/.omp/profiles/<name>/agent/APPEND_SYSTEM.md`, which omp
  auto-discovers and appends to its base system prompt. Measured on `omp/17.2.9`:
  launched in a blank cwd with `--no-skills` and the corpus nowhere on disk,
  `omp --profile tester` answers "My name is tester."

  **`--profile <name>` is this harness's `--agent <name>`.** It is the only name an
  omp launch carries — there is no `--agent` flag, `SessionStartEvent` has no
  payload, and the one near-miss (`agentId`) is SDK-only IRC routing reachable from
  neither the CLI nor an extension. The profile also exports `OMP_PROFILE` into the
  environment and roots a private config tree, which is what makes the rest work.

  **The per-agent scope is a DIRECTORY**, and that is the new shape. Claude attaches
  a hook inside a subagent's front-matter; codex declares hooks globally and narrows
  with a generated `matcher` regex. omp needs neither: its native config root is
  profile-scoped, so a module written to `profiles/<agent>/agent/extensions/` loads
  under that profile and no other. Composition is realized by WHERE the file is, so
  enforcement needs no selector and no runtime self-filter — the ambient form
  `MODEL.md` forbids outright. Every event omp can fire, this adapter can scope,
  which closes the bootstrap's finding that everything degraded to `steer` there.

  Three things the harness's own naming gets wrong, each corrected against its
  source rather than its doc comments: `turn.end` is `agent_end`, not `turn_end`
  (omp's "turn" is a MODEL turn and would have fired several times per exchange);
  `prompt.submit` is `before_agent_start`, not `turn_start` (which carries no prompt
  text); and `agent_start`/`agent_end` are the main loop, never subagents.

  ### `HarnessAdapter.agentRel` — the destination layout is the adapter's

  New required member: where an agent's definition lands ON THE HOST, relative to
  the harness home. The render tree's staging layout and a harness's own layout are
  two different facts, and deploy had them as one — `agents/<name><agentExt>`,
  hardcoded at four sites. Claude and codex both happen to match it, so the
  assumption held for two harnesses and was invisible until a third keyed its
  persona by a per-agent directory.

  ### Fixed: codex's per-agent enforcing constraints reached the host as nothing

  `enforcingSurface` was called with only its bindings while every implementation
  needed the `anchor → HarnessMechanism` map to know what command to wire. Codex's
  took the map as an optional parameter and the adapter wired it at arity one, so
  every binding hit `if (!m) continue` and the function returned `null` for all
  input — measured, not inferred. It stayed green throughout because the unit tests
  call the function directly with a map the production path never supplied. The port
  now threads it, and `enforcingSurface` may return many projections rather than one.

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

### Patch Changes

- Updated dependencies [3e9c103]
  - @cratylus/runtime@0.2.0
  - @cratylus/schema@0.1.2

## 0.1.1

### Patch Changes

- a019716: Every CLI reports the version its manifest declares.

  `0.1.0` shipped with `cratylus-run --version` and `cratylus --version` answering `0.0.0`: the
  number was a literal in TypeScript, and `changeset version` rewrites manifests rather than
  source, so the two diverged at the first release and would have stayed diverged. Each now
  reads its own manifest by package self-reference, and a gate holds the shape.

- Updated dependencies [a019716]
  - @cratylus/runtime@0.1.1
  - @cratylus/schema@0.1.1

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

### Patch Changes

- Updated dependencies [6b471c4]
  - @cratylus/runtime@0.1.0
  - @cratylus/schema@0.1.0
