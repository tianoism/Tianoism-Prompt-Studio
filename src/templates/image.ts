import type { PromptTemplate } from '../types';
import { allRequestText } from './helpers';

export const imageTemplate: PromptTemplate = {
  buildExecutionGuidance(request) {
    const text = allRequestText(request);
    const guidance = [
      'Translate the supplied visual direction into an art direction: make the requested subject the visual priority, then use supporting elements, spacing, and contrast to reinforce the stated purpose.',
      'Turn named colors, mood, lighting, and style into a coherent visual treatment only where the user supplied direction; leave unspecified creative choices open.',
    ];
    if (/\b(?:skincare|product|packaging|product ad|advertisement)\b/i.test(text)) {
      guidance.push('Keep the named product itself as the focal point. Use the supplied palette and restrained spacing to support the product without adding unprovided benefits or claims.');
    }
    if (/\bminimal(?:ist)?\b/i.test(text)) {
      guidance.push('Use negative space and a limited number of supporting elements so the minimalist direction remains clear rather than decorative.');
    }
    if (/\b(?:facebook|instagram|tiktok|linkedin|social media|mobile)\b/i.test(text)) {
      guidance.push('Respect the named platform and supplied dimensions. Keep required text readable at phone size, maintain clear hierarchy, and leave the requested safe spacing around text and brand elements.');
    }
    if (/\b(?:logo|brand|headline|text to include|exactly|verbatim)\b/i.test(text)) {
      guidance.push('Place supplied brand assets and exact copy as directed. Do not redraw, rewrite, embellish, or replace required text or a logo placeholder.');
    }
    guidance.push('Do not invent brand assets, product benefits, ingredients, certifications, or marketing claims.');
    return guidance;
  },
  findPotentialGaps(request) {
    const text = allRequestText(request);
    if (/\b(?:social media|facebook|instagram|poster|flyer|announcement graphic)\b/i.test(text) && !/\b\d{2,5}\s*[x×]\s*\d{2,5}\b/i.test(text)) {
      return ['The visual size is not specified. Ask about dimensions or platform-safe sizing only if the intended placement cannot be completed accurately without it.'];
    }
    return [];
  },
};
