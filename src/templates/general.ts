import type { PromptTemplate } from '../types';

export const generalTemplate: PromptTemplate = {
  buildExecutionGuidance() {
    return [
      'Break the stated objective into a direct sequence of work appropriate to the requested deliverable. Keep the result usable for its stated audience and purpose.',
      'Carry forward the supplied context, preferences, constraints, and output specifications. Do not force the task into an unrelated specialist framework.',
      'Where facts are missing, state the limit or ask the user if it materially affects correctness. Do not invent details to make the result appear complete.',
    ];
  },
  findPotentialGaps(request) {
    if (!request.output.trim() && /\b(?:send|publish|submit|file|print|deploy|deliver)\b/i.test(request.action)) {
      return ['The final format or destination is not stated. Ask about it only if it changes how the deliverable must be prepared; otherwise choose a simple, editable format and say what was chosen.'];
    }
    return [];
  },
};
