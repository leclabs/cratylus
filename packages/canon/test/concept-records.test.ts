// The build script that reads the domain model's records.

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  readConceptRecord,
  readConceptRecords,
  renderConceptRecords,
} from '../tooling/concept-records.js';

let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'concept-records-'));
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function write(rel: string, text: string): void {
  const path = join(root, 'design', 'model', rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

describe('reading a record', () => {
  it('takes the heading as the name and the paragraph under it as the definition', () => {
    expect(
      readConceptRecord('# basket\n\nWhere books wait\n', 'basket.md'),
    ).toEqual({ name: 'basket', definition: 'Where books wait' });
  });

  it('stops at the first ## heading and joins the lines with a space', () => {
    const text =
      '# basket\n\n  Where books wait,\nuntil paid for\n\nand are bagged\n\n## Examples\n\n### one\n';
    expect(readConceptRecord(text, 'basket.md').definition).toBe(
      'Where books wait, until paid for and are bagged',
    );
  });

  it('throws, naming the file, on a record without a heading or a definition', () => {
    expect(() => readConceptRecord('Where books wait\n', 'a.md')).toThrow(
      'a.md: the record has no # heading',
    );
    expect(() => readConceptRecord('# a\n\n## Examples\n', 'b.md')).toThrow(
      'b.md: the record has no precising definition',
    );
  });
});

describe('reading the domain model', () => {
  it('keys each record <context>/<concept>, in order, leaving out purpose.md and context.md', () => {
    write('purpose.md', '# Purpose\n\nTo sell books\n');
    write('stock/context.md', '**Relation:** none\n');
    write('stock/shelf.md', '# shelf\n\nWhere books wait\n');
    write('shop/context.md', '**Relation:** none\n');
    write('shop/till.md', '# till\n\nWhere a shopper pays\n');
    write(
      'shop/basket.md',
      '# basket\n\nWhere a shopper keeps books\n\n## Examples\n',
    );
    const records = readConceptRecords(root);
    expect(Object.keys(records)).toEqual([
      'shop/basket',
      'shop/till',
      'stock/shelf',
    ]);
    expect(records['shop/basket']).toEqual({
      name: 'basket',
      definition: 'Where a shopper keeps books',
    });
  });

  it('fails on a record it cannot read', () => {
    write('shop/till.md', 'Where a shopper pays\n');
    expect(() => readConceptRecords(root)).toThrow('till.md');
  });
});

describe('the generated module', () => {
  it('holds the records as const and their key type', () => {
    const source = renderConceptRecords({
      'shop/basket': { name: 'basket', definition: 'Where "books" wait' },
    });
    expect(source).toContain('export const CONCEPT_RECORDS = {');
    expect(source).toContain('"definition": "Where \\"books\\" wait"');
    expect(source).toContain('} as const;');
    expect(source).toContain(
      'export type ConceptId = keyof typeof CONCEPT_RECORDS;',
    );
  });
});
