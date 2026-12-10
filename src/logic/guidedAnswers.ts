import type { GuidedAnswers } from '../types';

export function preserveGuidedAnswers(answers: GuidedAnswers): GuidedAnswers {
  return {
    roleSelection: answers.roleSelection,
    customRole: answers.customRole,
    action: answers.action,
    context: answers.context,
    output: answers.output,
  };
}

export function getReviewAnswerStatus(answer: string): 'Provided' | 'Left blank' {
  return answer.trim().length > 0 ? 'Provided' : 'Left blank';
}
