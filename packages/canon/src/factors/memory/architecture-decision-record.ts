import { profileValue } from '../../concepts.js';
import type { Memory } from '../../manifest.js';

export const architectureDecisionRecord: Memory = profileValue(
  'architecture-decision-record',
  'design/architecture-decision-record',
);
