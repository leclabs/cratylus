// A concept's text in a rule or a profile value is its record's precising definition,
// taken from the domain model when canon is built
// (design/decisions/concept-text-is-composed-from-its-record.md). A source names a
// concept by its key, `<context>/<concept>`, typed by the generated records, so a key
// no record answers fails the typecheck.

import {
  CONCEPT_RECORDS,
  type ConceptId,
} from './concept-records.generated.js';

/** A concept record: its Cratylic name and precising definition. */
export interface ConceptRecord {
  readonly name: string;
  readonly definition: string;
}

/** The text composed from a set of concept records, keyed `<context>/<concept>`. */
export interface ConceptText<K extends string> {
  /** The definition as it continues a clause: its first letter lowercased, unless its
   *  first word is an acronym or is written capitalized in some record's name. */
  definitionOf(id: K): string;
  /** A rule's statement: `<Name>: <definition>.`, the name's first letter capitalized. */
  statementOf(id: K): string;
  /** A profile value: `<term> ≜ <definition>`, the term the value's own. */
  profileValue(term: string, id: K): string;
}

/** The text composed from `records`. */
export function conceptText<R extends Readonly<Record<string, ConceptRecord>>>(
  records: R,
): ConceptText<keyof R & string> {
  const capitalizedInNames = Object.values(records)
    .flatMap((record) => record.name.split(/\s+/))
    .filter((word) => /^\p{Lu}/u.test(word));
  const recordOf = (id: string): ConceptRecord => {
    const record = records[id];
    if (record === undefined) throw new Error(`no concept record ${id}`);
    return record;
  };
  const definitionOf = (id: string): string => {
    const { definition } = recordOf(id);
    const first = /^[^\s,;:.]*/.exec(definition)?.[0] ?? '';
    const acronym = /^\p{Lu}[\p{Lu}\d]+$/u.test(first);
    return acronym || capitalizedInNames.includes(first)
      ? definition
      : definition.charAt(0).toLowerCase() + definition.slice(1);
  };
  return {
    definitionOf,
    statementOf: (id) => {
      const { name } = recordOf(id);
      return `${name.charAt(0).toUpperCase()}${name.slice(1)}: ${definitionOf(id)}.`;
    },
    profileValue: (term, id) => `${term} ≜ ${definitionOf(id)}`,
  };
}

export const { definitionOf, statementOf, profileValue } =
  conceptText<typeof CONCEPT_RECORDS>(CONCEPT_RECORDS);

export type { ConceptId };
