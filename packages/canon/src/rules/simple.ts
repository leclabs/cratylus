import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Simple, adopted by its name. */
export const simple: Ruleset = {
  name: 'simple',
  description: 'Adopts simple.',
  rules: [
    {
      name: 'simple',
      description: 'Adopts simple.',
      statement: statementOf('design/simple'),
    },
  ],
};
