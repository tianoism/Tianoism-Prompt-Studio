import type { PromptInputError, PromptRequest } from '../types';

export function validatePromptInput(request: PromptRequest): readonly PromptInputError[] {
  const errors: PromptInputError[] = [];
  if (!request.action.trim()) {
    errors.push({ field: 'action', message: 'Describe what you need help with before generating a prompt.' });
  }
  if (request.roleIsCustom && !request.role.trim()) {
    errors.push({ field: 'customRole', message: 'Add a custom role or choose one of the suggested roles.' });
  }
  return errors;
}
