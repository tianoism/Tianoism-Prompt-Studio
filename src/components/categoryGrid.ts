import { categories } from '../data/categories';
import type { CategoryIconId, CategoryId } from '../types';

const icons: Record<CategoryIconId, string> = {
  image: '<rect x="7" y="10" width="50" height="44" rx="8"/><circle cx="40" cy="23" r="5" fill="var(--icon-cutout)"/><path d="m11 47 14-15 9 9 7-7 12 13v2H11z" fill="var(--icon-cutout)"/>',
  code: '<path d="M24 14 7 32l17 18 5-5-13-13 13-13zm16 0-5 5 13 13-13 13 5 5 17-18zM35 10l-9 44h7l9-44z"/>',
  writing: '<path d="M14 7h25l12 12v26a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V13a6 6 0 0 1 6-6"/><path d="M38 8v13h13" fill="var(--icon-cutout)"/><path d="m27 43-2 8 8-2 20-20-6-6z" fill="var(--icon-cutout)"/><path d="m45 23 6 6" fill="none" stroke="currentColor" stroke-width="3"/>',
  search: '<circle cx="27" cy="27" r="20"/><circle cx="27" cy="27" r="9" fill="var(--icon-cutout)"/><path d="m42 42 14 14-5 5-14-14z"/>',
  business: '<path d="M8 19h48a4 4 0 0 1 4 4v27a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V23a4 4 0 0 1 4-4m12-9h24a7 7 0 0 1 7 7v5h-7v-5H20v5h-7v-5a7 7 0 0 1 7-7"/><path d="M4 31h56v7H4z" fill="var(--icon-cutout)"/>',
  analytics: '<rect x="8" y="33" width="11" height="23" rx="2"/><rect x="26" y="22" width="11" height="34" rx="2"/><rect x="44" y="8" width="11" height="48" rx="2"/>',
  learning: '<path d="m3 24 29-16 29 16-29 16z"/><path d="M14 31v14c9 9 27 9 36 0V31L32 41z"/><path d="M57 27v18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  general: '<circle cx="20" cy="20" r="12"/><rect x="34" y="8" width="22" height="22" rx="5"/><path d="m20 36 14 20H6z"/><path d="M46 37c8 0 13 5 13 11s-5 9-13 9-13-3-13-9 5-11 13-11"/>',
};

export function categoryIconMarkup(icon: CategoryIconId): string {
  return `<svg class="category-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${icons[icon]}</svg>`;
}

export function renderCategoryGrid(): string {
  return categories.map((category, index) => `
    <button class="category-card" type="button" data-category="${category.id}" aria-pressed="false" aria-describedby="category-description-${category.id}" style="--card-index:${index}">
      <span class="category-icon-well category-icon-well--${category.icon}">${categoryIconMarkup(category.icon)}</span>
      <span class="category-name">${category.name}</span>
      <span class="category-description" id="category-description-${category.id}">${category.description}</span>
      <span class="category-arrow" aria-hidden="true">↗</span>
    </button>`).join('');
}

export function setSelectedCategory(id: CategoryId): void {
  document.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.category === id));
  });
}
