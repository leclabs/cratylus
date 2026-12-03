import type { Ruleset } from '@cratylus/schema';

/** The integration branch: the remote's default branch unless the project's context names another. */
export const integrationBranch: Ruleset = {
  name: 'integration-branch',
  description:
    "Integrates into the remote's default branch unless the project's context names another.",
  rules: [
    {
      name: 'integration-branch',
      description:
        "Work integrates into the remote's default branch unless the project's context names another.",
      statement:
        "The integration branch is the remote's default branch, unless the project's context names another; with neither, it is escalated to the product owner.",
    },
  ],
};
