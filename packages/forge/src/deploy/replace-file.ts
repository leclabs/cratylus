// The one way cratylus writes a host's own settings file
// (design/decisions/host-settings-are-replaced-whole.md): the dispatch-depth, model-roles
// and status-line writers all end here.
//
// The file is replaced whole, never truncated in place: the new text is written to a
// file of its own, created afresh beside the file a link resolves to, given that file's
// mode, and renamed over it, so a failed write leaves the original bytes and a linked
// settings file stays linked. A throw means the file is as it was.

import {
  constants,
  accessSync,
  chmodSync,
  closeSync,
  lstatSync,
  mkdirSync,
  openSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join } from 'node:path';

/** `path` holding `text`, replaced whole: written to a file created afresh beside the
 *  file a link at `path` resolves to, given that file's mode, then renamed over it, so a
 *  failure leaves the original as it was. A file its owner may not write, a link that
 *  resolves to nothing, and a leftover at the temporary name are refused (thrown),
 *  nothing touched. An absent file is created with its directory. */
export function replaceFile(path: string, text: string): void {
  const exists = lstatSync(path, { throwIfNoEntry: false }) !== undefined;
  // A dangling link throws ENOENT here: refused, the link left as it is.
  const target = exists ? realpathSync(path) : path;
  if (exists) accessSync(target, constants.W_OK);
  mkdirSync(dirname(target), { recursive: true });
  const temp = join(
    dirname(target),
    `.${basename(target)}.${process.pid}.cratylus`,
  );
  // Exclusive: an entry already at the name is refused (EEXIST) and never touched. A copy
  // of existing settings is owner-only until it takes the original's mode, so a run cut
  // short leaves no copy more readable than the original.
  const fd = openSync(temp, 'wx', exists ? 0o600 : 0o666);
  try {
    try {
      writeFileSync(fd, text);
    } finally {
      closeSync(fd);
    }
    // Set after creation, so the process's umask does not narrow it.
    if (exists) chmodSync(temp, statSync(target).mode & 0o7777);
    renameSync(temp, target);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}

/** The message of a thrown error, for a refusal that names why a file was left. */
export const reasonOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);
