import type { PromptRequest } from '../types';

export interface NormalizedRacoSection {
  key: 'role' | 'action' | 'context' | 'output';
  label: string;
  value: string;
  provided: boolean;
}

export interface NormalizedRacoRequest {
  request: PromptRequest;
  sections: readonly NormalizedRacoSection[];
}

/** Keeps user text byte-for-byte while providing consistent RACO labels to later stages. */
export function normalizeRacoRequest(request: PromptRequest): NormalizedRacoRequest {
  const sections: NormalizedRacoSection[] = [
    { key: 'role', label: 'Role', value: request.role, provided: request.role.trim().length > 0 },
    { key: 'action', label: 'Action', value: request.action, provided: request.action.trim().length > 0 },
    { key: 'context', label: 'Context', value: request.context, provided: request.context.trim().length > 0 },
    { key: 'output', label: 'Output', value: request.output, provided: request.output.trim().length > 0 },
  ];
  return { request, sections };
}
