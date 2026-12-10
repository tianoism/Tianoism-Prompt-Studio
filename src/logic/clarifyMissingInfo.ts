import { promptTemplates } from '../templates';
import { extractPlaceholders } from './placeholders';
import type { PromptRequest } from '../types';

interface Directive {
  phrase: string;
  kind: 'include' | 'avoid';
}

function normalizePhrase(phrase: string): string {
  return phrase.toLowerCase().replace(/^(?:a|an|the)\s+/, '').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
}

function findDirectives(text: string): Directive[] {
  const directives: Directive[] = [];
  const positive = /\b(?:include|add|keep|retain|preserve|use)\s+(?:(?:the|a|an)\s+)?([^,.;\n]+)/gi;
  const negative = /\b(?:avoid|exclude|leave out|do not (?:include|add|use|keep)|don't (?:include|add|use|keep)|must not (?:include|add|use|keep)|never (?:include|add|use|keep)|without)\s+(?:(?:the|a|an)\s+)?([^,.;\n]+)/gi;
  for (const match of text.matchAll(positive)) {
    const prefix = text.slice(Math.max(0, (match.index ?? 0) - 12), match.index);
    if (/\b(?:do not|don't|must not|never|avoid|exclude)\s*$/i.test(prefix)) continue;
    if (match[1]?.trim()) directives.push({ phrase: match[1].trim(), kind: 'include' });
  }
  for (const match of text.matchAll(negative)) {
    if (match[1]?.trim()) directives.push({ phrase: match[1].trim(), kind: 'avoid' });
  }
  return directives;
}

function findDirectConflicts(text: string): readonly string[] {
  const directives = findDirectives(text);
  const conflicts = new Set<string>();
  const positive = directives.filter((item) => item.kind === 'include');
  const negative = directives.filter((item) => item.kind === 'avoid');
  for (const include of positive) {
    for (const avoid of negative) {
      if (normalizePhrase(include.phrase) === normalizePhrase(avoid.phrase)) {
        conflicts.add(`The request both includes and excludes “${include.phrase}”.`);
      }
    }
  }
  return [...conflicts];
}

/** Produces notes for the receiving AI. Tianoism never opens its own clarification chat. */
export function clarifyMissingInfo(request: PromptRequest): readonly string[] {
  const source = [request.action, request.context, request.output].filter(Boolean).join('\n');
  const notes = [...promptTemplates[request.categoryId].findPotentialGaps(request)];
  const placeholders = extractPlaceholders(source);

  for (const placeholder of placeholders) {
    const index = source.indexOf(placeholder);
    const nearby = source.slice(Math.max(0, index - 100), index + placeholder.length + 100);
    if (/\b(?:back on|return(?:ing)?(?: to work)?|reopen on)\b/i.test(nearby) && /date/i.test(placeholder)) {
      notes.push(`The return date is unresolved at ${placeholder}. If this placeholder is meant to be replaced, ask the user for the actual date before finalizing; keep ${placeholder} unchanged until they supply it.`);
    } else {
      notes.push(`The request contains the unresolved placeholder ${placeholder}. Preserve it exactly. Ask for a replacement only if completing the requested deliverable requires its actual value.`);
    }
  }

  notes.push(...findDirectConflicts(source));
  return [...new Set(notes)];
}
