// Checks the package's `description` against the command's purpose.
//
// design/decisions/orientation-is-the-commands-self-description.md governs it. The
// `build` script runs it first, with node's type stripping, so this file holds erasable
// syntax only: it reads `PURPOSE` from the built `@cratylus/runtime`, which `^build`
// builds before this package's, and fails the build when the tracked manifest's
// `description` is not it, naming the description to set; the build writes no tracked file.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PURPOSE } from '@cratylus/runtime';

/** Why `manifest`'s `description` is not `purpose`, with the fix; undefined when it is. */
export function descriptionFault(
  manifest: string,
  purpose: string,
): string | undefined {
  const { description } = JSON.parse(manifest) as { description?: unknown };
  if (description === purpose) return undefined;
  return [
    'packages/cli/package.json\'s "description" is not the purpose built from design/model/purpose.md.',
    'Set it to:',
    JSON.stringify(purpose),
  ].join('\n');
}

/** The manifest this script checks. */
export const MANIFEST = fileURLToPath(
  new URL('../package.json', import.meta.url),
);

if (import.meta.main) {
  const fault = descriptionFault(readFileSync(MANIFEST, 'utf8'), PURPOSE);
  if (fault !== undefined) {
    console.error(fault);
    process.exitCode = 1;
  }
}
