import { promptTemplates } from '../templates';
import { buildPromptSections } from './buildPromptSections';
import { clarifyMissingInfo } from './clarifyMissingInfo';
import { classifyRequirements } from './classifyRequirements';
import { normalizeRacoRequest } from './normalizeRaco';
import { validatePromptQuality } from './validatePromptQuality';
import { validatePromptInput } from './validateInput';
import type { PromptGenerationResult, PromptRequest } from '../types';

/** Shared Guided/Quick pipeline: preserve RACO input, apply category rules, clarify, assemble, then validate quality. */
export function generatePrompt(request: PromptRequest): PromptGenerationResult {
  const errors = validatePromptInput(request);
  if (errors.length > 0) return { status: 'invalid', errors };

  const normalized = normalizeRacoRequest(request);
  const classified = classifyRequirements(normalized);
  const template = promptTemplates[request.categoryId];
  const executionGuidance = template.buildExecutionGuidance(request);
  const clarificationNotes = clarifyMissingInfo(request);
  const prompt = buildPromptSections(request, classified, executionGuidance, clarificationNotes);
  const quality = validatePromptQuality(classified, prompt, executionGuidance);

  if (!quality.passed) return { status: 'quality-error', report: quality };
  return { status: 'ready', prompt, quality };
}
