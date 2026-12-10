import { describe, expect, it, vi } from 'vitest';
import { copyToClipboard } from '../src/logic/copyToClipboard';

describe('prompt copy fallback', () => {
  it('uses the Clipboard API when available', async () => {
    const write = vi.fn(async (_value: string) => undefined);
    const fallback = vi.fn(() => 'selected' as const);
    await expect(copyToClipboard('A reviewed prompt', write, fallback)).resolves.toBe('copied');
    expect(write).toHaveBeenCalledWith('A reviewed prompt');
    expect(fallback).not.toHaveBeenCalled();
  });

  it('falls back to selecting the text if clipboard access rejects', async () => {
    const write = vi.fn(async () => { throw new Error('Clipboard denied'); });
    const fallback = vi.fn(() => 'selected' as const);
    await expect(copyToClipboard('A reviewed prompt', write, fallback)).resolves.toBe('selected');
    expect(fallback).toHaveBeenCalledOnce();
  });

  it('uses manual selection when the Clipboard API is unavailable', async () => {
    const fallback = vi.fn(() => 'selected' as const);
    await expect(copyToClipboard('A reviewed prompt', null, fallback)).resolves.toBe('selected');
    expect(fallback).toHaveBeenCalledOnce();
  });

  it('reports an unavailable fallback instead of rejecting when browser copy methods fail', async () => {
    await expect(copyToClipboard('A reviewed prompt', null, () => { throw new Error('No selection API'); })).resolves.toBe('unavailable');
  });
});
