import type { PromptTemplate } from '../types';
import { allRequestText } from './helpers';

export const businessTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Frame the work around the stated business objective and decision. Use the provided constraints, resources, customers, and decision criteria to compare practical options and their trade-offs.',
      'Separate user-supplied facts from assumptions and recommendations. Identify what evidence would change the decision, and label estimates as estimates only when a method and inputs support them.',
      'Do not invent market size, revenue, customer research, competitive evidence, budgets, or financial projections. Keep recommendations proportional to the evidence provided.',
    ];
    if (/\b(?:recommend|recommendation|choose|decision|prioriti[sz]e)\b/i.test(text)) {
      guidance.push('State the decision criteria used, explain why an option fits them, and show the key trade-offs rather than presenting an unsupported single answer.');
    }
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (/\b(?:budget|profit|revenue|market size|forecast|financial|investment)\b/i.test(text) && !/\b(?:provided|budget of|revenue of|data|figures|financial statements)\b/i.test(text)) {
      return ['The request refers to financial or market factors without supplying figures or evidence. Ask for those inputs if a numerical recommendation depends on them; otherwise describe the information gap and keep any analysis qualitative.'];
    }
    return [];
  },
};
