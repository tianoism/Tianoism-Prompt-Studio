import type { ClassifiedRequirements, PromptRequest } from '../types';

export function buildPromptSections(
  request: PromptRequest,
  requirements: ClassifiedRequirements,
  executionGuidance: readonly string[],
  clarificationNotes: readonly string[],
): string {
  const sections: string[] = [];
  const suppliedText = [requirements.action, requirements.context, requirements.output].join('\n').toLocaleLowerCase();
  if (requirements.role.trim() && !suppliedText.includes(requirements.role.toLocaleLowerCase())) {
    sections.push(`## Role\nUse this as the requested professional perspective, not a claim of real-world credentials.\n${requirements.role}`);
  }

  sections.push(`## Action\n${requirements.action}`);
  if (requirements.context.trim()) sections.push(`## Context and requirements\n${requirements.context}`);
  if (requirements.output.trim()) sections.push(`## Requested output\n${requirements.output}`);

  if (requirements.exactText.length > 0) {
    sections.push(`## Exact content to preserve\nKeep the following supplied text exactly as written. Do not rewrite, correct, omit, or replace it without the user's permission:\n${requirements.exactText.map((item) => `- ${item}`).join('\n')}`);
  }

  sections.push(`## ${categoryHeading(request.categoryId)} execution guidance\n${executionGuidance.map((step) => `- ${step}`).join('\n')}`);

  const clarification = [
    'Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.',
    'If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.',
    ...clarificationNotes,
  ];
  sections.push(`## Clarify only what is essential\n${clarification.map((note) => `- ${note}`).join('\n')}`);
  return sections.join('\n\n');
}

function categoryHeading(categoryId: PromptRequest['categoryId']): string {
  const headings: Readonly<Record<PromptRequest['categoryId'], string>> = {
    'image-visual': 'Visual design',
    'coding-development': 'Software engineering',
    'writing-content': 'Writing and content',
    'research-analysis': 'Research and evidence',
    'business-strategy': 'Business analysis',
    'data-productivity': 'Data and workflow',
    'learning-education': 'Learning design',
    'general-other': 'General task',
  };
  return headings[categoryId];
}
