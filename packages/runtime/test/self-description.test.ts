// The command's self-description: the orientation it prints, a line each for its purpose, how using
// it starts and its principle.

import { describe, expect, it } from 'vitest';
import {
  ORIENTATION,
  PRINCIPLE,
  PURPOSE,
  START,
} from '../src/self-description.js';

describe('the orientation', () => {
  it('states the principle, cratylism, with where its domain model lives', () => {
    expect(PRINCIPLE).toBe(
      'Its principle: cratylism, whose domain model is at https://github.com/leclabs/cratylus/tree/main/design/model/context-engineering.',
    );
  });

  it('is the purpose, the start and the principle, the principle last of three lines', () => {
    const lines = ORIENTATION.split('\n');
    expect(lines).toEqual([PURPOSE, START, PRINCIPLE]);
    expect(lines.at(-1)).toBe(PRINCIPLE);
  });
});
