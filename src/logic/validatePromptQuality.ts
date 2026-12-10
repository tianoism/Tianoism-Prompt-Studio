import type { ClassifiedRequirements, PromptQualityIssue, PromptQualityReport } from '../types';

export function validatePromptQuality(
  requirements: ClassifiedRequirements,
  prompt: string,
  executionGuidance: readonly string[],
): PromptQualityReport {
  const sectionHeaders = [...prompt.matchAll(/^## (.+)$/gm)].map((match) => match[1]?.trim().toLowerCase() ?? '');
  const duplicateSection = sectionHeaders.some((header, index) => sectionHeaders.indexOf(header) !== index);
  const noEmptySections = !/##[^\n]*\n\s*(?:##|$)/.test(prompt);
  const checks: Record<string, boolean> = {
    actionPreserved: requirements.action.length > 0 && prompt.includes(requirements.action),
    rolePreserved: !requirements.role.trim() || prompt.toLocaleLowerCase().includes(requirements.role.toLocaleLowerCase()),
    contextPreserved: !requirements.context.trim() || prompt.includes(requirements.context),
    outputPreserved: !requirements.output.trim() || prompt.includes(requirements.output),
    exactContentPreserved: requirements.exactText.every((text) => prompt.includes(text)),
    categoryGuidanceApplied: executionGuidance.length > 0 && executionGuidance.every((rule) => prompt.includes(rule)),
    receivingAiClarificationIncluded: prompt.includes('Before executing the task') && prompt.includes('wait for their answer'),
    noEmptySections,
    noDuplicateSections: !duplicateSection,
    noLegacyFiller: !prompt.includes('Please help with the request below'),
  };
  const messages: Readonly<Record<string, PromptQualityIssue>> = {
    actionPreserved: { code: 'missing-action', message: 'The action was not preserved in the generated prompt.' },
    rolePreserved: { code: 'missing-supplied-content', message: 'The selected role was not preserved.' },
    contextPreserved: { code: 'missing-supplied-content', message: 'Some supplied context was not preserved.' },
    outputPreserved: { code: 'missing-supplied-content', message: 'The requested output was not preserved.' },
    exactContentPreserved: { code: 'missing-supplied-content', message: 'Exact text or a placeholder was lost.' },
    categoryGuidanceApplied: { code: 'missing-category-guidance', message: 'Category-specific execution guidance is missing.' },
    receivingAiClarificationIncluded: { code: 'missing-clarification-policy', message: 'The receiving AI clarification policy is missing.' },
    noEmptySections: { code: 'empty-section', message: 'The prompt contains an empty section.' },
    noDuplicateSections: { code: 'duplicate-section', message: 'The prompt contains duplicate sections.' },
    noLegacyFiller: { code: 'duplicate-section', message: 'Generic legacy filler remains in the prompt.' },
  };
  const issues = Object.entries(checks).filter(([, passed]) => !passed).map(([key]) => messages[key]).filter((issue): issue is PromptQualityIssue => issue !== undefined);
  const passedCount = Object.values(checks).filter(Boolean).length;
  return {
    score: Math.round((passedCount / Object.keys(checks).length) * 100),
    passed: issues.length === 0,
    issues,
    checks,
  };
}
