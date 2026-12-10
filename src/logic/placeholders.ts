const placeholderPattern = /\[([A-Za-z][A-Za-z0-9 _-]{1,30})\]/g;

export function extractPlaceholders(text: string): readonly string[] {
  return [...new Set([...text.matchAll(placeholderPattern)].map((match) => match[0]))];
}
