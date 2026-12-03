# Host settings are replaced whole

Every write install makes to the harness's own settings (omp: `~/.omp/agent/config.yml`) goes through one writer, `packages/forge/src/deploy/replace-file.ts`: the dispatch-depth, model-roles and status-line writers all end there. The file is replaced whole, never truncated in place: the new text is written beside the file a link resolves to, owner-only until it takes that file's mode, then renamed over it, so a write that fails mid-way leaves the settings as they were and a linked settings file stays linked.

A settings file a writer cannot read, write or safely extend is left alone and named in a warning, with the setting to change by hand; install completes the rest (see `install-raises-a-short-dispatch-depth.md` for the dispatch depth's own conditions on an edit).
