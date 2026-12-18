// What cratylus makes of omp's system prompt for its own agents: omp's own, its identity
// replaced (design/decisions/omp-identity-is-replaced-by-its-place.md).
//
// omp's identity is the first paragraph of block 0, from its start to its first blank line,
// and is replaced only where block 0 opens with `You are`. It is found by its place, never by
// its wording, so the replacement holds across omp's releases; every other part of the prompt,
// block 0 from that blank line on, every other block and whatever a newer omp adds, is kept as
// omp built it, byte for byte. Where block 0 opens with no identity the replacement is a block
// of its own before omp's blocks, kept whole, and the session start says so.
//
// THE ONE HOME of the replacement function and of what replaces the identity. The CRATYLUS
// module carries them as text (the function as source, the constants as JSON), so the prompt a
// hook returns and the notice said at session start come from one function.

/** What follows a launched agent's definition: the definition governs where omp's guidance, kept
 *  after it, conflicts with it. */
export const OMP_DEFINITION_GOVERNS =
  'This definition governs where the guidance that follows conflicts with it.';

/** What replaces a dispatched agent's identity: its definition stays where omp's per-spawn block
 *  places it, as its role, which governs where omp's other guidance conflicts with it. */
export const OMP_ROLE_GOVERNS =
  "Your role governs where this prompt's other guidance conflicts with it.";

/** The banner of the `⁂ Role` section of a dispatched child's per-spawn block, whose body is the
 *  declaration omp rendered; it tells which declaration a child runs where two share a name
 *  in different cases, and nothing else. */
export const OMP_CHILD_ROLE_BANNER = '⁂ Role';

const literal = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The `⁂ Role` section of a dispatched child's per-spawn block, as the source of a regular
 *  expression built with the flag `m`: from its banner line to the next `⁂ ` line or the block's
 *  end. Its body is the declaration omp rendered. */
export const OMP_CHILD_ROLE_SECTION = `^${literal(OMP_CHILD_ROLE_BANNER)}$[\\s\\S]*?(?=^⁂ |(?![\\s\\S]))`;

/**
 * The replacement function and what it stands on, as the source of the CRATYLUS module (typed, no
 * template literal, so it embeds as text): `replaceIdentity(blocks, replacement)` answers the
 * prompt's blocks with omp's identity replaced and whether it was found, so the prompt a hook
 * returns and the notice said at session start never disagree. It holds nothing of omp's text
 * but the two words that open its identity.
 *
 * Found: block 0 opens with `You are`; its first paragraph, up to its first blank line (the
 * whole block where it has none), becomes the replacement, and block 0 from that blank line on
 * and every other block are kept byte for byte. Not found: the replacement is a block of its own
 * before omp's blocks, all of them kept. The result is a function of the blocks alone.
 */
export const OMP_PROMPT_REPLACEMENT_SOURCE: readonly string[] = String.raw`
// omp's identity: the first paragraph of block 0, found by its place.
function replaceIdentity(blocks: readonly string[], replacement: string): { blocks: string[]; found: boolean } {
  const head = blocks[0];
  if (head === undefined || !/^You are\b/.test(head)) return { blocks: [replacement, ...blocks], found: false };
  const end = head.search(/\r?\n[ \t]*\r?\n/);
  return { blocks: [replacement + (end < 0 ? "" : head.slice(end)), ...blocks.slice(1)], found: true };
}
`.split('\n');
