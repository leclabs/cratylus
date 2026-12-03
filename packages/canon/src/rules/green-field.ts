import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Green-field: existing work constrains only where a constraint is declared. */
export const greenField: Ruleset = {
  name: 'green-field',
  description: 'Existing work constrains only where declared.',
  rules: [
    {
      name: 'green-field',
      description: 'Existing work constrains only where declared.',
      statement: statementOf('behaviour-driven-development/green-field'),
      why: 'What exists is history; read as a constraint, it carries its accidents into new work.',
    },
  ],
};
