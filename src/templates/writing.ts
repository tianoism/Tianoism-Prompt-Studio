import type { PromptTemplate } from '../types';
import { allRequestText } from './helpers';

export const writingTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Produce the requested content itself, shaped for the stated purpose, reader, channel, and output format. Keep the central message and point of view consistent throughout.',
      'Use supplied tone, length, structure, and required wording as constraints. If exact wording is identified, reproduce it verbatim and do not paraphrase or silently omit it.',
      'Do not fabricate quotations, statistics, credentials, customer stories, citations, or personal experiences. Mark factual claims that need source material instead of presenting them as verified.',
    ];
    if (/\b(?:email|announcement|ad|advert|social|headline|caption|landing page)\b/i.test(text)) {
      guidance.push('Make the opening and information order fit the named content format, while keeping any call to action and supplied text easy to locate.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (/\b(?:quote|testimonial|customer story|case study|statistic|citation)\b/i.test(text) && !/\b(?:provided|source|attached|below|supplied)\b/i.test(text)) {
      return ['Source material for a requested quotation, testimonial, statistic, or citation is not identified. Ask the user for it before including a factual attribution; otherwise leave that element out or mark it for confirmation.'];
    }
    return [];
  },
};
