// The build step that checks the package's description against the command's purpose.

import { readFileSync } from 'node:fs';
import { PURPOSE } from '@cratylus/runtime';
import { describe, expect, it } from 'vitest';
import { MANIFEST, descriptionFault } from '../tooling/description.js';

const manifest = (description: string) =>
  `${JSON.stringify({ name: 'cratylus', description }, null, 2)}\n`;

describe('checking the description', () => {
  it('passes a manifest whose description is the purpose', () => {
    expect(
      descriptionFault(
        manifest('Cratylus is for "x".'),
        'Cratylus is for "x".',
      ),
    ).toBeUndefined();
  });

  it('fails an outdated description, naming the description to set', () => {
    expect(descriptionFault(manifest('old'), 'Cratylus is for "x".')).toBe(
      [
        'packages/cli/package.json\'s "description" is not the purpose built from design/model/purpose.md.',
        'Set it to:',
        '"Cratylus is for \\"x\\"."',
      ].join('\n'),
    );
  });

  it('fails a manifest without a description', () => {
    expect(descriptionFault('{ "name": "cratylus" }\n', 'x')).toContain(
      'Set it to:\n"x"',
    );
  });

  it('holds for the tracked manifest', () => {
    expect(descriptionFault(readFileSync(MANIFEST, 'utf8'), PURPOSE)).toBe(
      undefined,
    );
  });
});
