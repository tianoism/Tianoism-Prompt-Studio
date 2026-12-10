import { CUSTOM_ROLE_OPTION_ID } from '../data/roles';
import type { GuidedAnswers, GuidedValidationErrors } from '../types';

export function validateGuidedAnswers(answers: GuidedAnswers): GuidedValidationErrors {
  const errors: GuidedValidationErrors = {};
  if (!answers.action.trim()) errors.action = 'Describe what you want the AI to do before continuing.';
  if (answers.roleSelection === CUSTOM_ROLE_OPTION_ID && !answers.customRole.trim()) {
    errors.customRole = 'Add a custom role or choose one of the suggested roles.';
  }
  return errors;
}
