export type ClipboardCopyResult = 'copied' | 'selected' | 'unavailable';
export type LegacyCopyResult = 'copied' | 'selected' | 'unavailable';

export async function copyToClipboard(
  text: string,
  clipboardWrite: ((value: string) => Promise<void>) | null,
  fallbackCopy: () => LegacyCopyResult,
): Promise<ClipboardCopyResult> {
  const useFallback = (): ClipboardCopyResult => {
    try { return fallbackCopy(); } catch { return 'unavailable'; }
  };
  if (clipboardWrite) {
    try {
      await clipboardWrite(text);
      return 'copied';
    } catch {
      return useFallback();
    }
  }
  return useFallback();
}
