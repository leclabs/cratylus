// ─────────────────────────────────────────────────────────────────────────────
// The canon's rulesets: the named sets of rules an install offers, each taken
// whole, rule by rule, or not at all.
// ─────────────────────────────────────────────────────────────────────────────

import type { Ruleset } from '@cratylus/schema';
import { behaviourDrivenDevelopment } from './rules/behaviour-driven-development.js';
import { cleanCutover } from './rules/clean-cutover.js';
import { commitDiscipline } from './rules/commit-discipline.js';
import { contextEngineering } from './rules/context-engineering.js';
import { conventionalCommits } from './rules/conventional-commits.js';
import { coordination } from './rules/coordination.js';
import { establishedLibraries } from './rules/established-libraries.js';
import { greenField } from './rules/green-field.js';
import { integrationBranch } from './rules/integration-branch.js';
import { simple } from './rules/simple.js';
import { workspaceHygiene } from './rules/workspace-hygiene.js';

export const RULESETS: readonly Ruleset[] = [
  behaviourDrivenDevelopment,
  contextEngineering,
  integrationBranch,
  conventionalCommits,
  commitDiscipline,
  establishedLibraries,
  greenField,
  cleanCutover,
  simple,
  coordination,
  workspaceHygiene,
];
