import type { CategoryId, CategoryRoleCatalog } from '../types';

export const NO_ROLE_OPTION_ID = 'no-specific-role';
export const CUSTOM_ROLE_OPTION_ID = 'custom-role';

export const roleCatalog: Readonly<Record<CategoryId, CategoryRoleCatalog>> = {
  'image-visual': {
    defaultRoleId: 'graphic-designer',
    options: [
      { id: 'graphic-designer', label: 'Graphic Designer' },
      { id: 'art-director', label: 'Art Director' },
      { id: 'brand-designer', label: 'Brand Designer' },
      { id: 'illustrator', label: 'Illustrator' },
      { id: 'ui-ux-designer', label: 'UI/UX Designer' },
      { id: 'social-media-designer', label: 'Social Media Designer' },
      { id: 'packaging-designer', label: 'Packaging Designer' },
    ],
  },
  'coding-development': {
    defaultRoleId: 'software-engineer',
    options: [
      { id: 'software-engineer', label: 'Software Engineer' },
      { id: 'frontend-developer', label: 'Frontend Developer' },
      { id: 'backend-developer', label: 'Backend Developer' },
      { id: 'full-stack-developer', label: 'Full-Stack Developer' },
      { id: 'mobile-developer', label: 'Mobile Developer' },
      { id: 'qa-engineer', label: 'QA Engineer' },
      { id: 'software-architect', label: 'Software Architect' },
    ],
  },
  'writing-content': {
    defaultRoleId: 'copywriter',
    options: [
      { id: 'copywriter', label: 'Copywriter' },
      { id: 'content-strategist', label: 'Content Strategist' },
      { id: 'editor', label: 'Editor' },
      { id: 'technical-writer', label: 'Technical Writer' },
      { id: 'creative-writer', label: 'Creative Writer' },
      { id: 'brand-copywriter', label: 'Brand Copywriter' },
    ],
  },
  'research-analysis': {
    defaultRoleId: 'research-analyst',
    options: [
      { id: 'research-analyst', label: 'Research Analyst' },
      { id: 'data-analyst', label: 'Data Analyst' },
      { id: 'market-researcher', label: 'Market Researcher' },
      { id: 'academic-researcher', label: 'Academic Researcher' },
      { id: 'business-analyst', label: 'Business Analyst' },
    ],
  },
  'business-strategy': {
    defaultRoleId: 'business-strategist',
    options: [
      { id: 'business-strategist', label: 'Business Strategist' },
      { id: 'business-consultant', label: 'Business Consultant' },
      { id: 'marketing-strategist', label: 'Marketing Strategist' },
      { id: 'product-manager', label: 'Product Manager' },
      { id: 'operations-consultant', label: 'Operations Consultant' },
    ],
  },
  'data-productivity': {
    defaultRoleId: 'data-analyst',
    options: [
      { id: 'data-analyst', label: 'Data Analyst' },
      { id: 'automation-specialist', label: 'Automation Specialist' },
      { id: 'operations-analyst', label: 'Operations Analyst' },
      { id: 'productivity-consultant', label: 'Productivity Consultant' },
      { id: 'workflow-designer', label: 'Workflow Designer' },
    ],
  },
  'learning-education': {
    defaultRoleId: 'educator',
    options: [
      { id: 'educator', label: 'Educator' },
      { id: 'instructional-designer', label: 'Instructional Designer' },
      { id: 'subject-matter-expert', label: 'Subject Matter Expert' },
      { id: 'learning-coach', label: 'Learning Coach' },
      { id: 'curriculum-designer', label: 'Curriculum Designer' },
    ],
  },
  'general-other': {
    defaultRoleId: null,
    options: [
      { id: 'project-consultant', label: 'Project Consultant' },
      { id: 'problem-solving-specialist', label: 'Problem-Solving Specialist' },
      { id: 'general-professional-assistant', label: 'General Professional Assistant' },
    ],
  },
};

export function getDefaultRoleId(categoryId: CategoryId): string {
  return roleCatalog[categoryId].defaultRoleId ?? NO_ROLE_OPTION_ID;
}

export function resolveRole(categoryId: CategoryId, selection: string, customRole: string): string {
  if (selection === CUSTOM_ROLE_OPTION_ID) return customRole;
  if (selection === NO_ROLE_OPTION_ID) return '';
  return roleCatalog[categoryId].options.find((option) => option.id === selection)?.label ?? '';
}
