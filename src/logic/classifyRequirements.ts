import type { ClassifiedRequirements } from '../types';
import { extractPlaceholders } from './placeholders';
import type { NormalizedRacoRequest } from './normalizeRaco';

function unique(values: readonly string[]): readonly string[] {
  return [...new Set(values)];
}

export function classifyRequirements(normalized: NormalizedRacoRequest): ClassifiedRequirements {
  const get = (key: 'role' | 'action' | 'context' | 'output'): string => normalized.sections.find((section) => section.key === key)?.value ?? '';
  const role = get('role');
  const action = get('action');
  const context = get('context');
  const output = get('output');
  const source = [action, context, output].join('\n');
  const placeholders = extractPlaceholders(source);
  const includesExactWording = /\b(?:exact(?:ly)?|verbatim|spell\s+as\s+written|must\s+read|text\s+to\s+include|required\s+wording)\b/i.test(source);
  const exactText = includesExactWording
    ? unique([
      ...[...source.matchAll(/"([^"\n]+)"|“([^”\n]+)”|‘([^’\n]+)’|(?<!\w)'((?:[^'\n]|(?<=\w)'(?=\w))+)'(?!\w)/g)]
        .map((match) => match.slice(1).find(Boolean) ?? '')
        .filter(Boolean),
      ...placeholders,
    ])
    : placeholders;

  return {
    role,
    action,
    context,
    output,
    exactText,
    placeholders,
  };
}
