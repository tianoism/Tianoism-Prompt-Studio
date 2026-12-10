import type { CategoryId, TaskCategory } from '../types';

export const categories: readonly TaskCategory[] = [
  { id: 'image-visual', name: 'Image & Visual', description: 'Create images, graphics, illustrations, and visual concepts.', icon: 'image' },
  { id: 'coding-development', name: 'Coding & Development', description: 'Build, improve, debug, and understand software and applications.', icon: 'code' },
  { id: 'writing-content', name: 'Writing & Content', description: 'Write, edit, and develop content for different purposes and audiences.', icon: 'writing' },
  { id: 'research-analysis', name: 'Research & Analysis', description: 'Explore questions, investigate topics, compare information, and analyze findings.', icon: 'search' },
  { id: 'business-strategy', name: 'Business & Strategy', description: 'Develop business ideas, solve challenges, and plan strategic decisions.', icon: 'business' },
  { id: 'data-productivity', name: 'Data & Productivity', description: 'Organize information, analyze data, and improve everyday workflows.', icon: 'analytics' },
  { id: 'learning-education', name: 'Learning & Education', description: 'Learn new concepts, create lessons, and explain complex topics.', icon: 'learning' },
  { id: 'general-other', name: 'General / Other', description: "Work on tasks and ideas that don't fit neatly into another category.", icon: 'general' },
];

export function findCategory(id: string): TaskCategory | undefined {
  return categories.find((category) => category.id === id);
}

export function isCategoryId(value: string): value is CategoryId {
  return categories.some((category) => category.id === value);
}
