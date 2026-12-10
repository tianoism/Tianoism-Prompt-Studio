import { CUSTOM_ROLE_OPTION_ID, resolveRole } from '../data/roles';
import type { GuidedAnswers, PromptRequest, QuickAnswers, TaskCategory } from '../types';

export function createGuidedPromptRequest(category: TaskCategory, answers: GuidedAnswers): PromptRequest {
  return {
    categoryId: category.id,
    mode: 'guided',
    role: resolveRole(category.id, answers.roleSelection, answers.customRole),
    roleIsCustom: answers.roleSelection === CUSTOM_ROLE_OPTION_ID,
    action: answers.action,
    context: answers.context,
    output: answers.output,
  };
}

export function createQuickPromptRequest(category: TaskCategory, answers: QuickAnswers): PromptRequest {
  return {
    categoryId: category.id,
    mode: 'quick',
    role: resolveRole(category.id, answers.roleSelection, answers.customRole),
    roleIsCustom: answers.roleSelection === CUSTOM_ROLE_OPTION_ID,
    action: answers.taskDescription,
    context: '',
    output: '',
  };
}
