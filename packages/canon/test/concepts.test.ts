// A concept's text composed from its record: the forms, and the first-letter rule.

import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { requireRepoRoot } from '@cratylus/tooling/repo-root';
import { describe, expect, it } from 'vitest';
import { CONCEPT_RECORDS } from '../src/concept-records.generated.js';
import { conceptText } from '../src/concepts.js';
import { readConceptRecords } from '../tooling/concept-records.js';

const records = {
  'shop/basket': {
    name: 'basket',
    definition: 'Where a shopper keeps books until paying',
  },
  'shop/cratylic-till': {
    name: 'Cratylic till',
    definition: 'Cratylic books paid for, one receipt each',
  },
  'shop/mece': {
    name: 'mece',
    definition: 'MECE shelves, none shared',
  },
  'shop/aisle': {
    name: 'aisle',
    definition: 'Cratylic aisles are labelled; the others are not',
  },
  'shop/shelf': {
    name: 'shelf',
    definition: 'The wooden board holding books',
  },
} as const;

const { definitionOf, statementOf, profileValue } = conceptText(records);

describe('concept text composed from a record', () => {
  it('a definition continues a clause, its first letter lowercased', () => {
    expect(definitionOf('shop/shelf')).toBe('the wooden board holding books');
  });

  it('keeps the first letter of an acronym', () => {
    expect(definitionOf('shop/mece')).toBe('MECE shelves, none shared');
  });

  it("keeps the first letter of a word written capitalized in a record's name", () => {
    expect(definitionOf('shop/aisle')).toBe(
      'Cratylic aisles are labelled; the others are not',
    );
  });

  it('a statement is the name, capitalized, a colon and the definition, ended by a period', () => {
    expect(statementOf('shop/basket')).toBe(
      'Basket: where a shopper keeps books until paying.',
    );
    expect(statementOf('shop/cratylic-till')).toBe(
      'Cratylic till: Cratylic books paid for, one receipt each.',
    );
  });

  it("a profile value is the value's own term and the definition", () => {
    expect(profileValue('keeps-books', 'shop/basket')).toBe(
      'keeps-books ≜ where a shopper keeps books until paying',
    );
  });

  it('refuses an id no record answers', () => {
    expect(() => definitionOf('shop/nothing' as 'shop/basket')).toThrow(
      'no concept record shop/nothing',
    );
  });
});

describe('the records canon is built from', () => {
  it("are the domain model's, as the model holds them", () => {
    const root = requireRepoRoot(dirname(fileURLToPath(import.meta.url)));
    expect(CONCEPT_RECORDS).toEqual(readConceptRecords(root));
  });
});
