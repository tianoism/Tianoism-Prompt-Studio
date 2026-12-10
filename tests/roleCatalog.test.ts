import { describe, expect, it } from 'vitest';
import { categories } from '../src/data/categories';
import { CUSTOM_ROLE_OPTION_ID, NO_ROLE_OPTION_ID, getDefaultRoleId, resolveRole, roleCatalog } from '../src/data/roles';

describe('category role catalog', () => {
  it('has an independent set of recommended roles for all eight categories', () => {
    expect(Object.keys(roleCatalog)).toHaveLength(8);
    for (const category of categories) {
      const labels = roleCatalog[category.id].options.map((role) => role.label);
      expect(labels.length, category.id).toBeGreaterThanOrEqual(3);
      expect(new Set(labels).size, category.id).toBe(labels.length);
    }
  });

  it('uses relevant defaults where appropriate and leaves General / Other without a forced role', () => {
    expect(getDefaultRoleId('image-visual')).toBe('graphic-designer');
    expect(getDefaultRoleId('coding-development')).toBe('software-engineer');
    expect(getDefaultRoleId('general-other')).toBe(NO_ROLE_OPTION_ID);
    expect(resolveRole('general-other', NO_ROLE_OPTION_ID, '')).toBe('');
  });

  it('resolves suggested, custom, and no-role choices without adding credentials', () => {
    expect(resolveRole('image-visual', 'art-director', '')).toBe('Art Director');
    expect(resolveRole('coding-development', CUSTOM_ROLE_OPTION_ID, '  Accessibility-focused engineer  ')).toBe('  Accessibility-focused engineer  ');
    expect(resolveRole('coding-development', NO_ROLE_OPTION_ID, '')).toBe('');
  });
});
