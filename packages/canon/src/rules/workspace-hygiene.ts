import type { Ruleset } from '@cratylus/schema';
import { statementOf } from '../concepts.js';

/** Workspace hygiene, adopted by its name. */
export const workspaceHygiene: Ruleset = {
  name: 'workspace-hygiene',
  description: 'Adopts workspace hygiene.',
  rules: [
    {
      name: 'workspace-hygiene',
      description: 'Adopts workspace hygiene.',
      statement: statementOf('agent-design/workspace-hygiene'),
    },
  ],
};
