import { describe, expect, it } from 'vitest';
import { decideHomeNavigation, hasUnsavedAnswers, hasUnsavedSessionContent } from '../src/logic/homeNavigation';
import type { GuidedAnswers, SessionContent } from '../src/types';

const emptyAnswers: GuidedAnswers = { roleSelection: '', customRole: '', action: '', context: '', output: '' };
const emptySession: SessionContent = {
  guidedAnswers: null,
  quickAnswers: { taskDescription: '', roleSelection: '', customRole: '' },
  generatedPrompt: '',
};

describe('safe Home navigation', () => {
  it('returns home directly when there are no answers', () => {
    expect(hasUnsavedAnswers(null)).toBe(false);
    expect(decideHomeNavigation(emptyAnswers, null)).toBe('navigate');
    expect(hasUnsavedSessionContent(emptySession)).toBe(false);
  });

  it('confirms before discarding an action, context, output, role, or custom role', () => {
    for (const field of ['action', 'context', 'output', 'roleSelection', 'customRole'] as const) {
      expect(decideHomeNavigation({ ...emptyAnswers, [field]: 'A supplied value' }, null)).toBe('confirm');
    }
  });

  it('keeps the workspace after cancel and returns home only after confirmation', () => {
    const answers = { ...emptyAnswers, action: 'A task' };
    expect(decideHomeNavigation(answers, 'cancel')).toBe('stay');
    expect(decideHomeNavigation(answers, 'confirm')).toBe('navigate');
  });

  it('protects Quick input, role selection, and edited generated prompts', () => {
    for (const content of [
      { ...emptySession, quickAnswers: { ...emptySession.quickAnswers, taskDescription: 'A task' } },
      { ...emptySession, quickAnswers: { ...emptySession.quickAnswers, roleSelection: 'custom-role' } },
      { ...emptySession, generatedPrompt: 'An edited prompt' },
    ]) {
      expect(hasUnsavedSessionContent(content)).toBe(true);
      expect(decideHomeNavigation(content, null)).toBe('confirm');
      expect(decideHomeNavigation(content, 'cancel')).toBe('stay');
      expect(decideHomeNavigation(content, 'confirm')).toBe('navigate');
    }
  });
});
