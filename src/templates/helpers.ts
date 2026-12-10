import type { PromptRequest } from '../types';

export function allRequestText(request: PromptRequest): string {
  return [request.action, request.context, request.output].filter((value) => value.trim()).join('\n');
}

export function hasTechnicalStack(text: string): boolean {
  return /\b(?:typescript|javascript|python|java|c#|\.net|react|vue|angular|svelte|node(?:\.js)?|php|ruby|go|rust|swift|kotlin|flutter|framework|existing codebase|existing application)\b/i.test(text);
}

export function isSoftwareBuild(text: string): boolean {
  return /\b(?:build|create|implement|develop|make)\b.{0,100}\b(?:app|application|software|tracker|tool|website|program)\b/i.test(text);
}

export function hasDataSource(text: string): boolean {
  return /\b(?:dataset|spreadsheet|csv|database|records|rows|source file|input file|provided data|data\s+(?:provided|attached|below|above)|data in the attached)\b/i.test(text);
}

export function isDataAnalysis(text: string): boolean {
  return /\b(?:analy[sz]e|calculate|summari[sz]e|report|compute|chart|forecast)\b/i.test(text);
}
