import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Green-field, adopted by its name. */
export const greenField: Ruleset = {
  name: 'green-field',
  description: 'Adopts green-field.',
  rules: [
    {
      name: 'green-field',
      description: 'Adopts green-field.',
      statement: statementOf('behaviour-driven-development/green-field'),
      why: 'What exists is history; read as a constraint, it carries its accidents into new work.',
    },
  ],
};
