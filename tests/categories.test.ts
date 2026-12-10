import { describe, expect, it } from 'vitest';
import { categories, findCategory, isCategoryId } from '../src/data/categories';

describe('task categories', () => {
  it('provides all eight distinct task categories used by the landing page', () => {
    expect(categories).toHaveLength(8);
    expect(new Set(categories.map((category) => category.id)).size).toBe(8);
    expect(categories.map((category) => category.name)).toContain('General / Other');
  });

  it('returns a category by its stable identifier and undefined for unknown identifiers', () => {
    expect(findCategory('coding-development')?.name).toBe('Coding & Development');
    expect(findCategory('unknown')).toBeUndefined();
  });

  it('accepts only an existing category when a card is selected', () => {
    expect(isCategoryId('learning-education')).toBe(true);
    expect(isCategoryId('quick-builder')).toBe(false);
  });

  it('provides the approved definition and a filled-icon identifier for every category', () => {
    expect(categories.map(({ description }) => description)).toEqual([
      'Create images, graphics, illustrations, and visual concepts.',
      'Build, improve, debug, and understand software and applications.',
      'Write, edit, and develop content for different purposes and audiences.',
      'Explore questions, investigate topics, compare information, and analyze findings.',
      'Develop business ideas, solve challenges, and plan strategic decisions.',
      'Organize information, analyze data, and improve everyday workflows.',
      'Learn new concepts, create lessons, and explain complex topics.',
      "Work on tasks and ideas that don't fit neatly into another category.",
    ]);
    expect(categories.every((category) => category.icon.length > 0)).toBe(true);
  });
});
