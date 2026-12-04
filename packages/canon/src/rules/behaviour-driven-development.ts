import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Behaviour-driven development, engaged by a user story with its examples. */
export const behaviourDrivenDevelopment: Ruleset = {
  name: 'behaviour-driven-development',
  description:
    'Behaviour-driven development, engaged by a user story with its examples.',
  rules: [
    {
      name: 'behaviour-driven-development',
      description:
        'A user story with its examples engages behaviour-driven development.',
      statement: statementOf('behaviour-driven-development/user-story'),
    },
  ],
};
