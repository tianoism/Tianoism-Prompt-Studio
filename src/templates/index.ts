import type { CategoryId, PromptTemplate } from '../types';
import { businessTemplate } from './business';
import { codingTemplate } from './coding';
import { generalTemplate } from './general';
import { imageTemplate } from './image';
import { learningTemplate } from './learning';
import { productivityTemplate } from './productivity';
import { researchTemplate } from './research';
import { writingTemplate } from './writing';

export const promptTemplates: Readonly<Record<CategoryId, PromptTemplate>> = {
  'image-visual': imageTemplate,
  'coding-development': codingTemplate,
  'writing-content': writingTemplate,
  'research-analysis': researchTemplate,
  'business-strategy': businessTemplate,
  'data-productivity': productivityTemplate,
  'learning-education': learningTemplate,
  'general-other': generalTemplate,
};
