import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Ten principles of context engineering, each adopted by its name. */
export const contextEngineering: Ruleset = {
  name: 'context-engineering',
  description:
    'Ten principles of context engineering, each adopted by its name.',
  rules: [
    {
      name: 'context-engineering-cratylic-context-design',
      description: 'Context is authored by Cratylic context design.',
      statement: statementOf('context-engineering/cratylic-context-design'),
      why: 'A term already carries most of its concept, so the context carries only what the term leaves out.',
    },
    {
      name: 'context-engineering-maxim-of-quantity',
      description: 'Context follows the maxim of quantity.',
      statement: statementOf('context-engineering/maxim-of-quantity'),
    },
    {
      name: 'context-engineering-single-source-of-truth',
      description: 'Context keeps a single source of truth.',
      statement: statementOf('context-engineering/single-source-of-truth'),
    },
    {
      name: 'context-engineering-living-documentation',
      description: 'Persistent context is living documentation.',
      statement: statementOf('context-engineering/living-documentation'),
      why: 'A reader takes what it reads as what holds, so superseded text read beside current text clashes with it.',
    },
    {
      name: 'context-engineering-technical-register',
      description: 'Context is written in the technical register.',
      statement: statementOf('context-engineering/technical-register'),
    },
    {
      name: 'context-engineering-affirmative-instruction',
      description: 'Context gives affirmative instructions.',
      statement: statementOf('context-engineering/affirmative-instruction'),
      why: 'A reader acts on the state its context names, and naming an unwanted state primes it.',
    },
    {
      name: 'context-engineering-right-altitude',
      description: 'Context is written at the right altitude.',
      statement: statementOf('context-engineering/right-altitude'),
    },
    {
      name: 'context-engineering-context-sharing',
      description: "A handoff is a worker's assignment.",
      statement: statementOf('context-engineering/context-sharing'),
    },
    {
      name: 'context-engineering-progressive-disclosure',
      description: 'Context is disclosed progressively.',
      statement: statementOf('context-engineering/progressive-disclosure'),
    },
    {
      name: 'context-engineering-provenance',
      description: 'Persistent context keeps its provenance.',
      statement: statementOf('context-engineering/provenance'),
    },
  ],
};
