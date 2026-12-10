import type { CategoryId, GuidedQuestionCopy } from '../types';

const contextQuestion = {
  field: 'context' as const,
  question: 'What background or requirements should the AI know?',
  explanation: 'Context · Add facts, exact text, references, preferences, limitations, or anything that must stay as written.',
  placeholder: 'Include any background, exact wording, names, dates, dimensions, requirements, or restrictions that matter...',
};

const outputQuestion = {
  field: 'output' as const,
  question: 'What should the final result look like?',
  explanation: 'Output · Describe the deliverable, format, platform, length, or specifications when you have them.',
  placeholder: 'For example: a working Windows application, a 1080 × 1080 Facebook graphic, or a one-page lesson...',
};

export const guidedQuestionCopy: Readonly<Record<CategoryId, GuidedQuestionCopy>> = {
  'image-visual': {
    heading: "Let's bring your visual idea to life.",
    introduction: 'Describe the creative work you need. Role, context, and output details are optional.',
    actionQuestion: 'What should the AI create or design?',
    actionPlaceholder: 'Describe the image, graphic, illustration, or visual concept you want...',
    optionalQuestions: [contextQuestion, outputQuestion],
  },
  'coding-development': {
    heading: "Let's make your idea work.",
    introduction: 'Describe the software task and the result you expect. Add technical details only when you know them.',
    actionQuestion: 'What should the AI build, improve, debug, or explain?',
    actionPlaceholder: 'For example: build a working Windows expense tracker that imports a CSV and summarizes monthly spending...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Mention the existing codebase, operating system, language, framework, data handling, security, or constraints...' },
      { ...outputQuestion, placeholder: 'For example: working application code, a focused bug fix, a technical explanation, or a specification...' },
    ],
  },
  'writing-content': {
    heading: "Let's find the right words.",
    introduction: 'Describe what needs to be written and what it should accomplish.',
    actionQuestion: 'What should the AI write or edit?',
    actionPlaceholder: 'Name the content type, subject, and purpose in your own words...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Add the audience, message, tone, required wording, length, or things to avoid...' },
      outputQuestion,
    ],
  },
  'research-analysis': {
    heading: "Let's make sense of it.",
    introduction: 'Describe the question or comparison you need. Add scope and evidence preferences when known.',
    actionQuestion: 'What should the AI investigate, compare, or analyze?',
    actionPlaceholder: 'State the research question, topic, or comparison...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Add scope, time period, source preferences, evidence requirements, or comparison criteria...' },
      { ...outputQuestion, placeholder: 'For example: a sourced comparison table, concise findings, or an analysis with limitations...' },
    ],
  },
  'business-strategy': {
    heading: "Let's work through your next move.",
    introduction: 'Describe the decision, business idea, or challenge without needing a formal brief.',
    actionQuestion: 'What should the AI assess, plan, or recommend?',
    actionPlaceholder: 'Describe the business problem, decision, or opportunity...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Add goals, customers, resources, constraints, available evidence, or decision criteria...' },
      { ...outputQuestion, placeholder: 'For example: options with trade-offs, a practical plan, or a recommendation with assumptions...' },
    ],
  },
  'data-productivity': {
    heading: "Let's get things organized.",
    introduction: 'Describe the information or workflow and the improvement you need.',
    actionQuestion: 'What should the AI organize, analyze, or automate?',
    actionPlaceholder: 'Describe the data, repetitive task, or workflow...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Add sample data structure, current tools, workflow, privacy limits, or validation needs...' },
      { ...outputQuestion, placeholder: 'For example: a summary table, repeatable workflow, automation steps, or analysis...' },
    ],
  },
  'learning-education': {
    heading: "Let's make learning clearer.",
    introduction: 'Describe what should be learned or taught. Add learner details if you know them.',
    actionQuestion: 'What should the AI teach, explain, or help someone learn?',
    actionPlaceholder: 'Name the topic and what the learner should understand or do...',
    optionalQuestions: [
      { ...contextQuestion, placeholder: 'Add the audience, current level, learning objective, teaching preferences, or accessibility needs...' },
      { ...outputQuestion, placeholder: 'For example: a lesson plan, step-by-step explanation, exercises, or an assessment...' },
    ],
  },
  'general-other': {
    heading: 'Tell us what you have in mind.',
    introduction: 'No need to fit your idea into a category. Explain what you need in your own words.',
    actionQuestion: 'What should the AI help you accomplish?',
    actionPlaceholder: 'Describe the task, problem, or result you want...',
    optionalQuestions: [contextQuestion, outputQuestion],
  },
};

export function getGuidedQuestionCopy(categoryId: CategoryId): GuidedQuestionCopy {
  return guidedQuestionCopy[categoryId];
}
