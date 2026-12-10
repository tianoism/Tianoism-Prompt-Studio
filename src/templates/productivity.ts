import type { PromptTemplate } from '../types';
import { allRequestText, hasDataSource, isDataAnalysis } from './helpers';

export const productivityTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Treat the supplied data, process, and desired result as separate requirements. Describe the steps or calculations clearly enough to reproduce, and validate inputs before drawing conclusions.',
      'Keep the requested workflow and tools in scope. Explain how errors, missing values, duplicates, or unexpected inputs should be handled when they affect the result.',
      'Respect privacy and handling limits. Do not fabricate sample values, calculations, or claims that a result was verified against data that was not supplied.',
    ];
    if (/\b(?:automate|automation|workflow|repeat|recurring)\b/i.test(text)) {
      guidance.push('Make the workflow repeatable: identify its input, transformation, output, and any human approval step the user requested.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (isDataAnalysis(text) && !hasDataSource(text)) {
      return ['No dataset or source records are included. Ask the user for the data before calculating or reporting actual results; do not manufacture sample results as if they were real.'];
    }
    return [];
  },
};
