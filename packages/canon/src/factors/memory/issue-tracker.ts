import { profileValue } from '../../concepts.js';
import type { Memory } from '../../manifest.js';

export const issueTracker: Memory = profileValue(
  'issue-tracker',
  'behaviour-driven-development/issue-tracker',
);
