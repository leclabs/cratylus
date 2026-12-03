// The host's dispatch depth — the generations of dispatch the harness lets a session's
// dispatches go, raised to the team's where it is shorter
// (design/decisions/install-raises-a-short-dispatch-depth.md).
//
// A setting short of the team's, an absent one included (it then holds the harness's
// default), is set to exactly the team's: more is the product owner's, and a negative
// value is unlimited, so both are kept and nothing is written. The setting is a dotted
// key path (omp: `task.maxRecursionDepth`), kept in the host's config file beside the
// model roles.
//
// THE FILE IS HOST-OWNED, so it is EDITED, never re-emitted, for the reason
// `model-roles.ts` gives: the write is a text insertion or replacement of whole lines
// (`yaml-lines.ts` reads the file as lines), and every byte that is not the setting's own
// line survives. A block mapping on the path gains or changes its child at the
// indentation its children already use; a path with no key appends it as a block at
// the end of the file. What the edit cannot safely extend (a flow mapping, scalar,
// anchor, alias, tag, block scalar, or a value that is no integer) is left untouched
// and reported. The one exception is a file that is a single JSON document, written
// back whole where writing it back unchanged reproduces it byte for byte.
//
// An edit is written, and reported as raised, only where the edited text, read as the harness
// reads it (`js-yaml`'s `load`, as `read-settings.ts` does), sets the setting to the team's
// depth and every other setting as the original text read: a file the text edit would change
// the meaning of (a `...` terminator or a second document after the insertion, a `|+` block
// scalar whose trailing newlines it would strip) is refused. A file that cannot be read, nor
// its directory made, nor it written, is refused with the error's message. The file is
// replaced whole, never truncated in place: the edited text is written to a file of its
// own, created afresh beside the file a link resolves to, given that file's mode, and
// renamed over it, so a failed write leaves the original bytes and a linked settings file
// stays linked; a link that resolves to nothing is refused.
//
// Nothing of it is recorded as cratylus's: the setting is the product owner's from then on.
//
// It takes the path, the host's facts and the team's depth as DATA, so nothing here
// imports an adapter.

import {
  constants,
  accessSync,
  chmodSync,
  closeSync,
  existsSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { load } from 'js-yaml';
import type { DispatchDepthHost } from '../core/harness-adapter.js';
import { readDispatchDepth } from './read-settings.js';
import {
  TOP_LEVEL_KEY,
  inlineValue,
  isBlankOrComment,
  keyOf,
  splitLines,
} from './yaml-lines.js';

export interface RaiseDispatchDepthOpts {
  /** Report what would be done and write nothing. */
  readonly dry?: boolean;
}

/**
 * What became of the host's dispatch depth.
 *   - `kept`    — it is already the team's or more, or unlimited: nothing was written.
 *                 `found` is the depth in effect (the harness's default where unset).
 *   - `raised`  — it was short and is now the team's (under `dry`, would be). `from` is
 *                 the value the file sets as the harness reads it, `undefined` where it
 *                 sets none.
 *   - `refused` — it is short and the file cannot safely be extended: nothing was
 *                 written, and `reason` says why.
 */
export type DispatchDepthResult =
  | { readonly state: 'kept'; readonly path: string; readonly found: number }
  | {
      readonly state: 'raised';
      readonly path: string;
      readonly from: number | undefined;
      readonly to: number;
      /** Whether the file was written. */
      readonly wrote: boolean;
    }
  | {
      readonly state: 'refused';
      readonly path: string;
      readonly reason: string;
    };

/** Whether a depth in effect reaches the team's: unlimited, or at least it. */
const sufficient = (found: number, team: number): boolean =>
  found < 0 || found >= team;

const INTEGER = /^[+-]?\d+$/;
const SEQ_ITEM = /^-(?:[ \t]|$)/;
/** One level of indentation, for a block this adds. */
const STEP = '  ';

/**
 * Raise the dispatch depth `host` keeps in the config file at `path` to `depth`, the
 * team's, where it is shorter; a file that is absent is created. See the header for
 * what is edited and what is refused.
 */
export function raiseDispatchDepth(
  path: string,
  host: Pick<DispatchDepthHost, 'setting' | 'harnessDefault'>,
  depth: number,
  opts: RaiseDispatchDepthOpts = {},
): DispatchDepthResult {
  try {
    return raise(path, host, depth, opts);
  } catch (error) {
    return {
      state: 'refused',
      path,
      reason: error instanceof Error ? error.message : String(error),
    };
  }
}

function raise(
  path: string,
  host: Pick<DispatchDepthHost, 'setting' | 'harnessDefault'>,
  depth: number,
  opts: RaiseDispatchDepthOpts,
): DispatchDepthResult {
  const set = readDispatchDepth(path, host.setting);
  const known = set ?? host.harnessDefault;
  if (sufficient(known, depth)) return { state: 'kept', path, found: known };

  const exists = existsSync(path);
  const text = exists ? readFileSync(path, 'utf8') : '';
  const segments = host.setting.split('.');
  const plan = /^\s*\{/.test(text)
    ? planJson(text, segments, depth)
    : planYaml(text, segments, depth);
  if (plan.kind === 'refused') {
    return { state: 'refused', path, reason: plan.reason };
  }
  if (plan.kind === 'kept') {
    return { state: 'kept', path, found: plan.found };
  }
  if (!readsAsIntended(text, plan.next, segments, depth)) {
    return {
      state: 'refused',
      path,
      reason: `the edit would change other settings or not be read as \`${host.setting}: ${depth}\`, so it cannot be made safely`,
    };
  }
  if (opts.dry !== true) replaceFile(path, plan.next);
  return {
    state: 'raised',
    path,
    from: set,
    to: depth,
    wrote: opts.dry !== true,
  };
}

/** `path` holding `text`, replaced whole: written to a file created afresh beside the
 *  file a link at `path` resolves to, given that file's mode, then renamed over it, so a
 *  failure leaves the original as it was. A file its owner may not write, a link that
 *  resolves to nothing, and a leftover at the temporary name are refused, nothing
 *  touched. An absent file is created with its directory. */
function replaceFile(path: string, text: string): void {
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

// ── The edit, read as the harness reads it ───────────────────────────────────

type Mapping = Record<string, unknown>;

const mappingOf = (value: unknown): Mapping | undefined =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Mapping)
    : undefined;

/** The settings `text` holds as a mapping (a blank file holds none); `undefined` where
 *  it does not read as one document of settings. */
function settingsOf(text: string): Mapping | undefined {
  try {
    const doc = load(text);
    return doc === undefined || doc === null ? {} : mappingOf(doc);
  } catch {
    return undefined;
  }
}

/** The value at `segments`, `undefined` where the path does not lead to one. */
function valueAt(doc: Mapping, segments: string[]): unknown {
  let node: unknown = doc;
  for (const segment of segments) node = mappingOf(node)?.[segment];
  return node;
}

/** `doc` without the setting at `segments`, and without the mappings (or empty values)
 *  that held only it. Edits `doc` in place. */
function strip(doc: Mapping, segments: string[]): void {
  const [head, ...rest] = segments as [string, ...string[]];
  if (rest.length === 0) {
    delete doc[head];
    return;
  }
  const child = doc[head];
  const below = mappingOf(child);
  if (below !== undefined) strip(below, rest);
  if (
    child === null ||
    (below !== undefined && Object.keys(below).length === 0)
  )
    delete doc[head];
}

/** Whether `next`, read as the harness reads it, sets the setting at `segments` to
 *  `depth` and every other setting as `original` reads. */
function readsAsIntended(
  original: string,
  next: string,
  segments: string[],
  depth: number,
): boolean {
  const before = settingsOf(original);
  const after = settingsOf(next);
  if (before === undefined || after === undefined) return false;
  if (valueAt(after, segments) !== depth) return false;
  strip(before, segments);
  strip(after, segments);
  return isDeepStrictEqual(before, after);
}

type Plan =
  | { kind: 'refused'; reason: string }
  | { kind: 'kept'; found: number }
  | { kind: 'edit'; from: number | undefined; next: string };

// ── YAML ─────────────────────────────────────────────────────────────────────

/** The indentation a line opens with. */
const indentOf = (line: string): string => /^[ \t]*/.exec(line)?.[0] as string;

function planYaml(text: string, segments: string[], depth: number): Plan {
  const setting = segments.join('.');
  const lines = splitLines(text);
  const eol = lines.find(([, t]) => t !== '')?.[1] || '\n';
  const at = (i: number): string => (lines[i] as [string, string])[0];
  const refuse = (reason: string): Plan => ({ kind: 'refused', reason });

  // The block the path is looked up in: the document's own at first, then each key's.
  let parentAt = -1;
  let parentIndent = '';
  for (let k = 0; k < segments.length; k++) {
    const segment = segments[k] as string;
    const top = parentAt === -1;
    // The block's lines: every following line until a content line at the parent's own
    // indentation or less (the document's own runs to the end; a column-0 comment, as
    // anywhere, ends nothing).
    let end = lines.length;
    if (!top) {
      for (let i = parentAt + 1; i < lines.length; i++) {
        const line = at(i);
        if (isBlankOrComment(line)) continue;
        if (indentOf(line).length <= parentIndent.length) {
          // A sequence at the key's own indentation is the key's value.
          if (
            indentOf(line) === parentIndent &&
            SEQ_ITEM.test(line.trimStart())
          )
            return refuse(
              `\`${segments[k - 1]}\` holds a sequence, so \`${segment}\` cannot be added to it safely`,
            );
          end = i;
          break;
        }
      }
    }

    let childIndent: string | undefined;
    let last = parentAt; // the last line of the block that carries content
    let found = -1;
    for (let i = parentAt + 1; i < end; i++) {
      const line = at(i);
      if (isBlankOrComment(line)) continue;
      if (top) {
        if (/^(---|\.\.\.)(\s|$)/.test(line) || line.startsWith('%')) continue;
        if (/^[ \t]/.test(line)) {
          last = i;
          continue;
        }
      }
      const indent = indentOf(line);
      if (childIndent === undefined) {
        childIndent = indent;
        if (keyOf(line.slice(indent.length)) === undefined) {
          return refuse(
            top
              ? `the file is not a block mapping at its top level, so \`${setting}\` cannot be set safely`
              : `\`${segments[k - 1]}\` is not a mapping of \`key: value\` lines, so \`${segment}\` cannot be added safely`,
          );
        }
      }
      last = i;
      if (indent === childIndent) {
        const key = keyOf(line.slice(indent.length));
        if (key !== undefined) {
          if (key === segment && found === -1) found = i;
        }
      } else if (indent.length < childIndent.length) {
        return refuse(
          `\`${segments[k - 1] ?? 'the file'}\` has entries at inconsistent indentation, so \`${segment}\` cannot be set safely`,
        );
      }
    }

    if (found === -1) {
      // Absent: this segment and the ones below it are appended as a block.
      const base = childIndent ?? (top ? '' : parentIndent + STEP);
      const added = segments
        .slice(k)
        .map(
          (s, n) =>
            `${base}${STEP.repeat(n)}${s}:${k + n === segments.length - 1 ? ` ${depth}` : ''}`,
        );
      if (top) {
        const lead = text === '' || /[\r\n]$/.test(text) ? '' : eol;
        return {
          kind: 'edit',
          from: undefined,
          next: `${text}${lead}${added.join(eol)}${eol}`,
        };
      }
      const [anchor, anchorEol] = lines[last] as [string, string];
      const head = lines
        .slice(0, last)
        .map(([t, e]) => t + e)
        .join('');
      const tail = lines
        .slice(last + 1)
        .map(([t, e]) => t + e)
        .join('');
      return {
        kind: 'edit',
        from: undefined,
        next:
          anchorEol === ''
            ? `${head}${anchor}${eol}${added.join(eol)}`
            : `${head}${anchor}${anchorEol}${added.join(eol)}${eol}${tail}`,
      };
    }

    const line = at(found);
    const indent = childIndent as string;
    const content = line.slice(indent.length);
    const headLength = TOP_LEVEL_KEY.exec(content)?.[0].length ?? 0;
    const value = inlineValue(content.slice(headLength));
    if (k < segments.length - 1) {
      if (value !== '') {
        return refuse(
          `\`${segment}\` holds the inline value \`${value}\` (a flow mapping, scalar, anchor, alias or tag), which cannot be extended by inserting lines`,
        );
      }
      parentAt = found;
      parentIndent = indent;
      continue;
    }

    // The setting's own line.
    let from: number | undefined;
    if (value === '') {
      for (let i = found + 1; i < end; i++) {
        const next = at(i);
        if (isBlankOrComment(next)) continue;
        if (indentOf(next).length > indent.length) {
          return refuse(
            `\`${segment}\` holds a nested block, not a number, so it cannot be set safely`,
          );
        }
        break;
      }
    } else if (INTEGER.test(value)) {
      from = Number(value);
      if (sufficient(from, depth)) return { kind: 'kept', found: from };
    } else {
      return refuse(
        `\`${setting}\` holds \`${value}\`, which is not a plain integer, so it cannot be set safely`,
      );
    }
    // The value is replaced where it stands: the key, its spacing and any comment stay.
    const rest = line.slice(indent.length + headLength);
    const spaced = /^[ \t]*/.exec(rest)?.[0] as string;
    const after = rest.slice(spaced.length);
    const replaced =
      value === ''
        ? `${line.slice(0, indent.length + headLength)}${/[ \t]$/.test(line.slice(0, indent.length + headLength)) ? '' : ' '}${depth}${after === '' ? '' : ` ${after}`}`
        : `${line.slice(0, indent.length + headLength)}${spaced}${depth}${after.slice(value.length)}`;
    return {
      kind: 'edit',
      from,
      next: lines.map(([t, e], i) => (i === found ? replaced : t) + e).join(''),
    };
  }
  /* c8 ignore next */
  return refuse('the setting has no path');
}

// ── JSON ─────────────────────────────────────────────────────────────────────

/** The JSON layouts a document is written back in: compact, or indented by two
 *  spaces, four, or a tab. */
const JSON_LAYOUTS: readonly (number | string | undefined)[] = [
  undefined,
  2,
  4,
  '\t',
];

const isMapping = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** {@link planYaml} for a file that is one JSON document: edited only where writing it
 *  back unchanged reproduces it byte for byte, so nothing of the host's is lost. */
function planJson(text: string, segments: string[], depth: number): Plan {
  const setting = segments.join('.');
  const refuse = (reason: string): Plan => ({ kind: 'refused', reason });
  let doc: unknown;
  try {
    doc = JSON.parse(text);
  } catch {
    return refuse(
      `the file opens a flow mapping that is not JSON, so \`${setting}\` cannot be set safely`,
    );
  }
  if (!isMapping(doc)) {
    return refuse(
      `the file is a JSON document that is not an object, so \`${setting}\` cannot be set safely`,
    );
  }
  const terminator = /\r?\n$/.exec(text)?.[0] ?? '';
  const body = text.slice(0, text.length - terminator.length);
  const layout = JSON_LAYOUTS.findIndex(
    (l) => JSON.stringify(doc, null, l) === body,
  );
  if (layout < 0) {
    return refuse(
      `the file is JSON in a layout that writing it back would change, so \`${setting}\` cannot be set without rewriting bytes of yours`,
    );
  }
  // Each mapping on the path is copied with the change, so the document keeps its order.
  type Step =
    | Exclude<Plan, { kind: 'edit' }>
    | {
        kind: 'edit';
        from: number | undefined;
        next: Record<string, unknown>;
      };
  const raised = (node: Record<string, unknown>, k: number): Step => {
    const segment = segments[k] as string;
    const held = node[segment];
    if (k === segments.length - 1) {
      if (held !== undefined && held !== null) {
        if (typeof held !== 'number' || !Number.isInteger(held)) {
          return refuse(
            `\`${setting}\` holds ${JSON.stringify(held)}, which is not an integer, so it cannot be set safely`,
          ) as Step;
        }
        if (sufficient(held, depth)) return { kind: 'kept', found: held };
      }
      return {
        kind: 'edit',
        from: typeof held === 'number' ? held : undefined,
        next: { ...node, [segment]: depth },
      };
    }
    if (held !== undefined && held !== null && !isMapping(held)) {
      return refuse(
        `\`${segment}\` holds ${JSON.stringify(held)}, not a mapping, so \`${segments[k + 1]}\` cannot be added safely`,
      ) as Step;
    }
    const below = raised(isMapping(held) ? held : {}, k + 1);
    return below.kind === 'edit'
      ? { ...below, next: { ...node, [segment]: below.next } }
      : below;
  };
  const result = raised(doc, 0);
  if (result.kind !== 'edit') return result;
  return {
    kind: 'edit',
    from: result.from,
    next: `${JSON.stringify(result.next, null, JSON_LAYOUTS[layout])}${terminator}`,
  };
}
