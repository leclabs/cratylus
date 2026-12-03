import { profileValue } from '../../concepts.js';
import type { Memory } from '../../manifest.js';

export const domainModel: Memory = profileValue(
  'domain-model',
  'behaviour-driven-development/domain-model',
);
