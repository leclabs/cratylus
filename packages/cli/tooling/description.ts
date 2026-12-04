// Writes the package's `description` from the command's purpose.
//
// design/decisions/orientation-is-the-commands-self-description.md governs it. The
// `build` script runs it first, with node's type stripping, so this file holds erasable
// syntax only: it reads `PURPOSE` from the built `@cratylus/runtime`, which `^build`
// builds before this package's, and rewrites the manifest's `description` line when it
// differs, so a hand edit is overwritten by the next build.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PURPOSE } from '@cratylus/runtime';

/** `manifest`'s source with its `description` set to `description`, the rest untouched.
 *  Throws when the manifest has no one-line `description`. */
export function withDescription(manifest: string, description: string): string {
  const line = /^(\s*"description": ).*(,)$/m;
  if (!line.test(manifest))
    throw new Error('package.json has no one-line "description"');
  return manifest.replace(
    line,
    (_, head, tail) => `${head}${JSON.stringify(description)}${tail}`,
  );
}

/** The manifest this script writes. */
export const MANIFEST = fileURLToPath(
  new URL('../package.json', import.meta.url),
);

if (import.meta.main) {
  const before = readFileSync(MANIFEST, 'utf8');
  const after = withDescription(before, PURPOSE);
  if (after !== before) writeFileSync(MANIFEST, after);
}
