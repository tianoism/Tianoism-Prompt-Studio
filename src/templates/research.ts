import type { PromptTemplate } from '../types';
import { allRequestText } from './helpers';

export const researchTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Answer the stated research question directly. Organize investigation around the supplied scope, period, evidence requirements, and comparison criteria instead of expanding into an unrelated survey.',
      'Use sources that can actually be checked. Cite the source for factual claims, distinguish evidence from interpretation, and disclose gaps, conflicting evidence, and limitations.',
      'Do not invent sources, quotations, citations, results, or a research method that was not performed. If current evidence is required, state the date and limits of the search.',
    ];
    if (/\b(?:compare|comparison|versus|vs\.?|alternatives)\b/i.test(text)) {
      guidance.push('Compare the named options against the same supplied criteria, and make meaningful differences visible rather than blending them into one summary.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (/\b(?:current|latest|today|recent|this year|as of)\b/i.test(text) && !/\b(?:as of|through|between|from \d{4}|\d{4}\s*(?:to|-)\s*\d{4})\b/i.test(text)) {
      return ['The time boundary for the current information is not specific. Ask for an as-of date only if the requested comparison depends on a precise cutoff; otherwise disclose the date of the evidence used.'];
    }
    return [];
  },
};
