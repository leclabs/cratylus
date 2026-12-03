import { profileValue } from '../../concepts.js';
import type { PerceptionScope } from '../../manifest.js';

export const domainModel: PerceptionScope = profileValue(
  'domain-model',
  'behaviour-driven-development/domain-model',
);
