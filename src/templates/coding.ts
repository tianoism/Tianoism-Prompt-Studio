import type { PromptTemplate } from '../types';
import { allRequestText, hasTechnicalStack, isSoftwareBuild } from './helpers';

export const codingTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Deliver the artifact the user actually requested. For requested working software, provide a functioning implementation in the stated environment rather than replacing it with pseudocode, a tutorial, or a specification.',
      'If the user asks for a plan, explanation, or specification, provide that deliverable without assuming they want an implementation.',
      'Use supplied repository patterns, language, framework, platform, and integration boundaries. Implement the requested behavior with suitable input validation and error handling.',
      'Add focused tests for behavior that can be tested, and provide setup and usage steps that match the requested deliverable. Never say tests were run unless they were executed.',
    ];
    if (/\b(?:personal|expense|payment|customer|account|password|private|sensitive)\b/i.test(text)) {
      guidance.push('Handle personal or financial data conservatively: minimize collection, avoid exposing secrets, validate imports, and explain any storage or privacy behavior.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (isSoftwareBuild(text) && !hasTechnicalStack(text)) {
      return ['No language or framework is stated. Ask the user only if that choice materially affects compatibility, installation, or integration; otherwise make a clearly stated, reversible implementation choice without changing the requested deliverable.'];
    }
    return [];
  },
};
