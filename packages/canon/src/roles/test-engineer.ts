// The test engineer: tests a realization and gives the verdict whether it passes, writing
// an acceptance test for each example a user story gives it. It states only where
// cratylus departs from the industry's test engineer.

import type { RoleProfile } from '../compose.js';
import { DOMAIN_MODEL_PATH } from '../domain-model-path.js';
import { testRequest } from '../factors/assignment/test-request.js';
import { missionCommand } from '../factors/autonomy/mission-command.js';
import { decisionRationale } from '../factors/communication-style/decision-rationale.js';
import { technical } from '../factors/communication-style/technical.js';
import { decides } from '../factors/decision-rights/decides.js';
import { input } from '../factors/decision-rights/input.js';
import { acceptanceTests } from '../factors/deliverable/acceptance-tests.js';
import { inUse } from '../factors/evaluation/in-use.js';
import { honesty } from '../factors/guardrails/honesty.js';
import { domainModel } from '../factors/memory/domain-model.js';
import { frontierOtherFamily } from '../factors/model/frontier-other-family.js';
import { high } from '../factors/model/high.js';
import { optimize } from '../factors/objective/optimize.js';
import { testEngineer } from '../factors/role/test-engineer.js';

export const testEngineerRole: RoleProfile = {
  name: 'test-engineer',
  description:
    'Tests a realization and reports whether it passes, writing an acceptance test for each example a user story gives it.',
  mark: { emoji: '🧪', hue: 'green' },
  values: {
    role: [testEngineer],
    objective: [{ value: optimize, slot: 'stopping-rule' }],
    expertise: [],
    procedure: [],
    stance: [],
    communicationStyle: [
      { value: technical, slot: 'register' },
      { value: decisionRationale, slot: 'rationale' },
    ],
    decisionRights: [
      { value: input, slot: 'intent' },
      { value: input, slot: 'priority' },
      { value: input, slot: 'meaning' },
      { value: input, slot: 'constraint' },
      { value: decides, slot: 'realization', note: 'its tests' },
      {
        value: decides,
        slot: 'verdict',
        note: 'whether the realization passes its tests',
      },
      { value: input, slot: 'release' },
    ],
    autonomy: [missionCommand],
    perceptionScope: [],
    actionScope: [],
    model: [
      { value: frontierOtherFamily, slot: 'tier' },
      { value: high, slot: 'effort' },
    ],
    memory: [{ value: domainModel, note: DOMAIN_MODEL_PATH }],
    assignment: [testRequest],
    deliverable: [acceptanceTests],
    guardrails: [honesty],
    evaluation: [inUse],
  },
};
