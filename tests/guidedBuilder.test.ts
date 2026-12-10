import { describe, expect, it } from 'vitest';
import { categories } from '../src/data/categories';
import { getDefaultRoleId } from '../src/data/roles';
import { getGuidedQuestionCopy } from '../src/data/guidedQuestions';
import { getReviewAnswerStatus, preserveGuidedAnswers } from '../src/logic/guidedAnswers';
import { validateGuidedAnswers } from '../src/logic/guidedValidation';
import type { GuidedAnswers } from '../src/types';

const answers: GuidedAnswers = {
  roleSelection: 'no-specific-role', customRole: '', action: 'A clear description of the task', context: '', output: '',
};

describe('Guided RACO Builder', () => {
  it('requires only an action and leaves role, context, and output optional', () => {
    expect(validateGuidedAnswers(answers)).toEqual({});
  });

  it('shows a helpful action error and validates a selected custom role', () => {
    expect(validateGuidedAnswers({ ...answers, action: '  \n  ' })).toEqual({ action: 'Describe what you want the AI to do before continuing.' });
    expect(validateGuidedAnswers({ ...answers, roleSelection: 'custom-role', customRole: '' })).toEqual({ customRole: 'Add a custom role or choose one of the suggested roles.' });
  });

  it('preserves every supplied RACO field exactly through review and edit', () => {
    const original: GuidedAnswers = {
      roleSelection: 'custom-role',
      customRole: '  Expert perspective\n  ',
      action: '  Build this\nwith a second line.  ',
      context: 'keep these words exactly\n\nwith a blank line',
      output: '  Working code\nand setup steps.  ',
    };
    expect(preserveGuidedAnswers(original)).toEqual(original);
  });

  it('reports optional information as Provided or Left blank without trimming stored answers', () => {
    expect(getReviewAnswerStatus('  some answer  ')).toBe('Provided');
    expect(getReviewAnswerStatus(' \n ')).toBe('Left blank');
  });

  it('provides category-specific natural Action questions and suggested roles for relevant tasks', () => {
    expect(categories).toHaveLength(8);
    for (const category of categories) {
      const copy = getGuidedQuestionCopy(category.id);
      expect(copy.actionQuestion.length).toBeGreaterThan(12);
      expect(copy.actionPlaceholder.length).toBeGreaterThan(20);
      expect(copy.optionalQuestions.map((field) => field.field)).toEqual(['context', 'output']);
    }
    expect(getDefaultRoleId('image-visual')).toBe('graphic-designer');
    expect(getDefaultRoleId('general-other')).toBe('no-specific-role');
  });
});
