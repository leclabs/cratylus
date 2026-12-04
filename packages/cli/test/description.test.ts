// The build script that writes the package's description from the command's purpose.

import { describe, expect, it } from 'vitest';
import { withDescription } from '../tooling/description.js';

const manifest = `{
  "name": "cratylus",
  "description": "old, with a \\"quote\\"",
  "scripts": { "build": "tsup" }
}
`;

describe('writing the description', () => {
  it('replaces the description line and nothing else', () => {
    expect(withDescription(manifest, 'Cratylus is for "x".')).toBe(`{
  "name": "cratylus",
  "description": "Cratylus is for \\"x\\".",
  "scripts": { "build": "tsup" }
}
`);
  });

  it('leaves a manifest already holding the description as it is', () => {
    const written = withDescription(manifest, 'same');
    expect(withDescription(written, 'same')).toBe(written);
  });

  it('throws on a manifest without a one-line description', () => {
    expect(() => withDescription('{ "name": "cratylus" }\n', 'x')).toThrow(
      'package.json has no one-line "description"',
    );
  });
});
