import type { CategoryId, PromptRequest } from '../../src/types';

export interface PromptBenchmark {
  id: string;
  categoryId: CategoryId;
  request: PromptRequest;
  checks: readonly string[];
}

export const tinaoismHolidayRequest = `You are a professional graphic designer creating a social media announcement graphic for a company called 'Tinaoism.'

Create a polished, Facebook-ready announcement graphic (square 1080x1080, 1:1 ratio) informing customers that the company will observe the December 8 non-working holiday in the Philippines (Feast of the Immaculate Conception).

TEXT TO INCLUDE (spell exactly as written):
- Headline: 'HOLIDAY NOTICE'
- Main text: 'We will be closed on December 8'
- Subtext: 'Happy Feast of the Immaculate Conception! We'll be back on [DATE].'
- Brand name: 'Tinaoism' (in the bottom corner as a logo placeholder)

DESIGN STYLE:
- Clean, modern, and warm with a festive Filipino Christmas-season feel
- Color palette: soft Marian blue, white, and gold accents, with touches of warm red
- Decorative elements: a glowing Filipino parol (star lantern), subtle sparkles, and soft bokeh lights. Keep it tasteful and respectful, with no religious figures or statues
- Layout: large bold headline at the top, main message centered, subtext below, with generous white space around the text so it is easy to read on a phone
- Typography: bold sans-serif for the headline, elegant and readable font for the supporting text, high contrast against the background
- Leave a clear space in the bottom corner for a logo

MOOD: Professional, friendly, calm, and celebratory.

AVOID: cluttered layouts, misspelled or garbled text, tiny fonts, stock-photo look, overly religious imagery, distorted decorations.`;

function request(
  categoryId: CategoryId,
  action: string,
  context = '',
  output = '',
  role = '',
  mode: PromptRequest['mode'] = 'quick',
): PromptRequest {
  return { categoryId, mode, role, roleIsCustom: false, action, context, output };
}

export const promptBenchmarks: readonly PromptBenchmark[] = [
  {
    id: 'tinaoism-holiday-announcement',
    categoryId: 'image-visual',
    request: request('image-visual', tinaoismHolidayRequest, '', '', 'Graphic Designer'),
    checks: [
      'professional graphic designer', 'Tinaoism', 'Facebook-ready', '1080x1080', '1:1 ratio',
      'December 8 non-working holiday in the Philippines', 'HOLIDAY NOTICE', 'We will be closed on December 8',
      'Happy Feast of the Immaculate Conception! We\'ll be back on [DATE].', 'in the bottom corner as a logo placeholder',
      'soft Marian blue, white, and gold accents, with touches of warm red', 'glowing Filipino parol', 'subtle sparkles',
      'soft bokeh lights', 'no religious figures or statues', 'large bold headline at the top, main message centered, subtext below',
      'easy to read on a phone', 'bold sans-serif for the headline', 'elegant and readable font', 'high contrast against the background',
      'clear space in the bottom corner for a logo', 'Professional, friendly, calm, and celebratory', 'cluttered layouts',
      'misspelled or garbled text', 'tiny fonts', 'stock-photo look', 'overly religious imagery', 'distorted decorations',
    ],
  },
  {
    id: 'skincare-advertising-graphic',
    categoryId: 'image-visual',
    request: request('image-visual', 'Create a premium skincare ad. Use a minimalist style and warm neutral colors. Keep the product as the main focus.', 'Use only the product photograph and claims supplied by the brand.', 'A square social ad with clear room for the supplied logo.', 'Art Director', 'guided'),
    checks: ['minimalist style', 'warm neutral colors', 'product as the main focus'],
  },
  {
    id: 'windows-expense-tracker',
    categoryId: 'coding-development',
    request: request('coding-development', 'Create a working Windows expense tracker that imports a CSV and summarizes monthly spending.', 'Keep the imported rows private. Validate malformed amounts and explain setup for a Windows user.', 'Working application code, tests for CSV parsing and monthly totals, and setup instructions.', 'Software Engineer', 'guided'),
    checks: ['working Windows expense tracker', 'imports a CSV', 'monthly spending', 'Validate malformed amounts', 'setup instructions'],
  },
  {
    id: 'professional-business-writing',
    categoryId: 'writing-content',
    request: request('writing-content', 'Write a professional follow-up email after a project kickoff.', 'Audience: a client team. Tone: warm, concise, and confident. Mention that notes will be shared Friday.', 'A subject line and email body.', 'Copywriter', 'guided'),
    checks: ['project kickoff', 'client team', 'shared Friday', 'subject line and email body'],
  },
  {
    id: 'research-comparison',
    categoryId: 'research-analysis',
    request: request('research-analysis', 'Compare the strongest arguments for and against a four-day workweek.', 'Use peer-reviewed research and clearly separate measured outcomes from opinion.', 'A comparison table followed by a short limitations section.', 'Research Analyst', 'guided'),
    checks: ['four-day workweek', 'peer-reviewed research', 'measured outcomes from opinion', 'limitations section'],
  },
  {
    id: 'business-strategy',
    categoryId: 'business-strategy',
    request: request('business-strategy', 'Assess whether a small neighborhood bakery should expand its catering service.', 'The bakery has a small staff and wants to avoid taking on debt. No sales or customer survey data is available.', 'Options with trade-offs and a low-risk way to test demand.', 'Business Strategist', 'guided'),
    checks: ['neighborhood bakery', 'small staff', 'avoid taking on debt', 'No sales or customer survey data is available', 'test demand'],
  },
  {
    id: 'data-automation',
    categoryId: 'data-productivity',
    request: request('data-productivity', 'Build an automation that calculates weekly totals and flags unusual expense entries.', 'Input will be a CSV export; do not upload it to a third-party service.', 'A repeatable local workflow with validation and a summary report.', 'Automation Specialist', 'guided'),
    checks: ['weekly totals', 'unusual expense entries', 'CSV export', 'do not upload it to a third-party service', 'validation'],
  },
  {
    id: 'educational-lesson',
    categoryId: 'learning-education',
    request: request('learning-education', 'Create a lesson that teaches students how to identify reliable online sources.', 'Audience: high-school students who have already practiced basic web searches.', 'A 45-minute lesson plan with an activity and a short assessment.', 'Educator', 'guided'),
    checks: ['reliable online sources', 'high-school students', 'basic web searches', '45-minute lesson plan', 'assessment'],
  },
  {
    id: 'general-task',
    categoryId: 'general-other',
    request: request('general-other', 'Help me plan a move to a new apartment.', 'I can pack on weekends and want to keep the process manageable.', 'A week-by-week checklist.', '', 'guided'),
    checks: ['move to a new apartment', 'pack on weekends', 'manageable', 'week-by-week checklist'],
  },
];
