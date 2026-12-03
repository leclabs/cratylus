import { DOMAIN_MODEL_PATH } from '../../domain-model-path.js';
import type { ActionScope } from '../../manifest.js';

export const writeDomainModel: ActionScope = `write-domain-model ≜ write ${DOMAIN_MODEL_PATH} directly`;
