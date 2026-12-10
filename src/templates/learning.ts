import type { PromptTemplate } from '../types';
import { allRequestText } from './helpers';

export const learningTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Turn the stated topic into a learning experience that advances the supplied objective in a clear order. Explain new terms before relying on them and connect each example to the learner’s goal.',
      'Match vocabulary, pace, examples, and practice to the learner level and audience the user supplied. Do not assume mastery or prior knowledge that was not stated.',
      'When the requested deliverable is a lesson or learning activity, include a way to check the stated objective, such as a short practice task or comprehension check, if it fits the requested format.',
    ];
    if (/\b(?:lesson|course|curriculum|teach|training|workshop)\b/i.test(text)) {
      guidance.push('Structure the teaching material into usable stages with a clear transition from explanation to guided practice and independent application when appropriate.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (/\b(?:lesson|teach|explain|training|course)\b/i.test(text) && !/\b(?:beginner|intermediate|advanced|grade|age|level|already know|prior knowledge|experienced)\b/i.test(text)) {
      return ['The learner’s current level is not stated. Ask about it only if it would materially change the explanation; otherwise start with accessible language and explain any assumed prerequisite.'];
    }
    return [];
  },
};
