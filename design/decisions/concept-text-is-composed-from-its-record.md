# Concept text is composed from its record

A rule statement or a profile value carrying a concept that has a record in `design/model/` takes the concept's text from that record, composed when the canon is built; no canon source writes a record's precising definition by hand.

canon's build reads the records first: `packages/canon/tooling/concept-records.ts`, run by node, writes each record's Cratylic name and precising definition, as the record holds them and keyed `<context>/<concept>`, to `packages/canon/src/concept-records.generated.ts`, which git ignores; `tsc` then compiles it with the rest of `src/`, so the published canon carries the text and needs no domain model at run time. `build`, `dev`, `typecheck`, `test` and `typecheck:test` each write it first, and canon's cached typechecks take `design/model/` as an input. A canon source names a concept by its key, typed by the generated module, so a key no record answers fails the typecheck.

The forms:

- a rule statement is `<Cratylic name>: <precising definition>.`, the name's first letter capitalized; its `why` and `description` stay canon's own;
- a profile value is `<term> ≜ <precising definition>`, the term the value's own, as the register `cratylic` carries the definition of `context-engineering/cratylism`; a realization fact the record does not hold, such as where the domain model lives, is the entry's note.

The precising definition is carried verbatim but for its first letter, lowercased because it continues a clause, unless its first word is an acronym or is written capitalized in some record's Cratylic name (`Cratylic`).

canon's build reads a record with its own small reader, of the heading and the paragraph under it, rather than the model check's in `@cratylus/runtime`: meaning never references mechanism, and canon importing runtime is the edge the package-boundary gate refuses. The model check, in the same `pnpm check`, holds each record to its form; the reader fails the build on a record it cannot read.
