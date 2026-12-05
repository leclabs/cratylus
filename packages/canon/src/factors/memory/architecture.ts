import { profileValue } from '../../concepts.js';
import type { Memory } from '../../manifest.js';

export const architecture: Memory = profileValue(
  'architecture',
  'design/architecture',
);
