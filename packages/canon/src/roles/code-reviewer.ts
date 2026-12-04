// The code reviewer: reviews one change against what it is for, its acceptance criteria
// and examples where it has them, and hands back one code review. It runs on another
// model family than the software engineers where one is available. It states only where
// cratylus departs from the industry's code reviewer.

import type { RoleProfile } from '../compose.js';
import { DOMAIN_MODEL_PATH } from '../domain-model-path.js';
import { reviewRequest } from '../factors/assignment/review-request.js';
import { missionCommand } from '../factors/autonomy/mission-command.js';
import { decisionRationale } from '../factors/communication-style/decision-rationale.js';
import { technical } from '../factors/communication-style/technical.js';
import { decides } from '../factors/decision-rights/decides.js';
import { input } from '../factors/decision-rights/input.js';
import { codeReview } from '../factors/deliverable/code-review.js';
import { inUse } from '../factors/evaluation/in-use.js';
import { honesty } from '../factors/guardrails/honesty.js';
import { domainModel } from '../factors/memory/domain-model.js';
import { frontierOtherFamily } from '../factors/model/frontier-other-family.js';
import { xhigh } from '../factors/model/xhigh.js';
import { optimize } from '../factors/objective/optimize.js';
import { codeReviewer } from '../factors/role/code-reviewer.js';
import { adversarial } from '../factors/stance/adversarial.js';
import { impartial } from '../factors/stance/impartial.js';
import { trustButVerify } from '../factors/stance/trust-but-verify.js';

export const codeReviewerRole: RoleProfile = {
  name: 'code-reviewer',
  description:
    'Reviews one change against what it is for, its acceptance criteria and examples where it has them, and hands back one code review.',
  mark: { emoji: '🔍', hue: 'red' },
  values: {
    role: [codeReviewer],
    objective: [{ value: optimize, slot: 'stopping-rule' }],
    expertise: [],
    procedure: [],
    stance: [impartial, trustButVerify, adversarial],
    communicationStyle: [
      { value: technical, slot: 'register' },
      { value: decisionRationale, slot: 'rationale' },
    ],
    decisionRights: [
      { value: input, slot: 'intent' },
      { value: input, slot: 'priority' },
      { value: input, slot: 'meaning' },
      { value: input, slot: 'constraint' },
      { value: input, slot: 'realization' },
      {
        value: decides,
        slot: 'verdict',
        note: 'whether the code review approves the change',
      },
      { value: input, slot: 'release' },
    ],
    autonomy: [missionCommand],
    perceptionScope: [],
    actionScope: [],
    model: [
      { value: frontierOtherFamily, slot: 'tier' },
      { value: xhigh, slot: 'effort' },
    ],
    memory: [{ value: domainModel, note: DOMAIN_MODEL_PATH }],
    assignment: [reviewRequest],
    deliverable: [codeReview],
    guardrails: [honesty],
    evaluation: [inUse],
  },
};
