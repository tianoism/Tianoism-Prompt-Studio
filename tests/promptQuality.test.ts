import { describe, expect, it } from 'vitest';
import { classifyRequirements } from '../src/logic/classifyRequirements';
import { normalizeRacoRequest } from '../src/logic/normalizeRaco';
import { generatePrompt } from '../src/logic/generatePrompt';
import { validatePromptQuality } from '../src/logic/validatePromptQuality';
import { extractPlaceholders } from '../src/logic/placeholders';
import { promptTemplates } from '../src/templates';
import type { PromptRequest } from '../src/types';

const request: PromptRequest = {
  categoryId: 'writing-content', mode: 'guided', role: 'Editor', roleIsCustom: false,
  action: '  Write the supplied announcement.\nKeep the line breaks.  ',
  context: 'Required sentence: "Applications close Friday."',
  output: 'A short email body.',
};

describe('prompt quality checks', () => {
  it('reports structural preservation checks without claiming to score subjective quality', () => {
    const result = generatePrompt(request);
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.quality.score).toBe(100);
      expect(result.quality.checks.actionPreserved).toBe(true);
      expect(result.quality.checks.contextPreserved).toBe(true);
      expect(result.quality.checks.outputPreserved).toBe(true);
      expect(result.quality.checks.categoryGuidanceApplied).toBe(true);
    }
  });

  it('flags a lost context field instead of accepting any non-empty output as successful', () => {
    const normalized = normalizeRacoRequest(request);
    const requirements = classifyRequirements(normalized);
    const guidance = promptTemplates[request.categoryId].buildExecutionGuidance(request);
    const generated = generatePrompt(request);
    expect(generated.status).toBe('ready');
    if (generated.status !== 'ready') return;
    const damagedPrompt = generated.prompt.replace(request.context, '');
    const report = validatePromptQuality(requirements, damagedPrompt, guidance);
    expect(report.passed).toBe(false);
    expect(report.checks.contextPreserved).toBe(false);
    expect(report.issues.map((issue) => issue.message)).toContain('Some supplied context was not preserved.');
  });

  it('normalizes RACO structure without modifying submitted text', () => {
    const normalized = normalizeRacoRequest(request);
    expect(normalized.sections.map((section) => [section.key, section.provided])).toEqual([
      ['role', true], ['action', true], ['context', true], ['output', true],
    ]);
    expect(normalized.sections[1]?.value).toBe(request.action);
  });

  it('keeps exact quoted content and placeholders in the explicit preservation checks', () => {
    const input: PromptRequest = { ...request, action: 'Write exactly: "KEEP THIS" and leave [DATE] in the copy.' };
    const result = generatePrompt(input);
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain('"KEEP THIS"');
      expect(result.prompt).toContain('[DATE]');
      expect(result.quality.checks.exactContentPreserved).toBe(true);
    }
  });

  it('recognizes uppercase and snake-case placeholders without changing them', () => {
    expect(extractPlaceholders('Back on [DATE], contact [company_name].')).toEqual(['[DATE]', '[company_name]']);
  });
});
