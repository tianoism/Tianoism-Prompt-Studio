import type { GuidedAnswers, QuickAnswers } from '../types';

export type HomeDecision = 'confirm' | 'stay' | 'navigate';
export type HomeConfirmation = 'confirm' | 'cancel' | null;

export interface SessionContent {
  guidedAnswers: GuidedAnswers | null;
  quickAnswers: QuickAnswers;
  generatedPrompt: string;
}

export function hasUnsavedAnswers(answers: GuidedAnswers | null): boolean {
  return answers !== null && [answers.roleSelection, answers.customRole, answers.action, answers.context, answers.output].some((answer) => answer.length > 0);
}

export function hasUnsavedSessionContent(content: SessionContent): boolean {
  return hasUnsavedAnswers(content.guidedAnswers)
    || Object.values(content.quickAnswers).some((answer) => answer.length > 0)
    || content.generatedPrompt.length > 0;
}

export function decideHomeNavigation(content: GuidedAnswers | SessionContent | null, confirmation: HomeConfirmation): HomeDecision {
  const hasContent = content !== null && ('guidedAnswers' in content ? hasUnsavedSessionContent(content) : hasUnsavedAnswers(content));
  if (!hasContent) return 'navigate';
  if (confirmation === null) return 'confirm';
  return confirmation === 'confirm' ? 'navigate' : 'stay';
}
