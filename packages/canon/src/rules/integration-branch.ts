import type { Ruleset } from '@cratylus/schema';

/** The integration branch, adopted by its name. */
export const integrationBranch: Ruleset = {
  name: 'integration-branch',
  description: 'Adopts the integration branch by its name.',
  rules: [
    {
      name: 'integration-branch',
      description: 'Work integrates into the integration branch.',
      statement: 'Work integrates into the integration branch.',
    },
  ],
};
