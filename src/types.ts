export type CategoryId =
  | 'image-visual'
  | 'coding-development'
  | 'writing-content'
  | 'research-analysis'
  | 'business-strategy'
  | 'data-productivity'
  | 'learning-education'
  | 'general-other';

export type CategoryIconId = 'image' | 'code' | 'writing' | 'search' | 'business' | 'analytics' | 'learning' | 'general';

export interface TaskCategory {
  id: CategoryId;
  name: string;
  description: string;
  icon: CategoryIconId;
}

export interface GuidedAnswers {
  roleSelection: string;
  customRole: string;
  action: string;
  context: string;
  output: string;
}

export interface QuickAnswers {
  taskDescription: string;
  roleSelection: string;
  customRole: string;
}

export type GuidedAnswerField = keyof GuidedAnswers;
export type GuidedValidationErrors = Partial<Record<'action' | 'customRole', string>>;
export type BuilderMode = 'guided' | 'quick';

export interface PromptRequest {
  categoryId: CategoryId;
  mode: BuilderMode;
  role: string;
  roleIsCustom: boolean;
  action: string;
  context: string;
  output: string;
}

export interface ClassifiedRequirements {
  role: string;
  action: string;
  context: string;
  output: string;
  exactText: readonly string[];
  placeholders: readonly string[];
}

export interface PromptTemplate {
  buildExecutionGuidance(request: PromptRequest): readonly string[];
  findPotentialGaps(request: PromptRequest): readonly string[];
}

export interface PromptQualityIssue {
  code: 'missing-action' | 'missing-supplied-content' | 'missing-category-guidance' | 'missing-clarification-policy' | 'empty-section' | 'duplicate-section';
  message: string;
}

export interface PromptQualityReport {
  score: number;
  passed: boolean;
  issues: readonly PromptQualityIssue[];
  checks: Readonly<Record<string, boolean>>;
}

export interface PromptInputError {
  field: 'action' | 'customRole';
  message: string;
}

export type PromptGenerationResult =
  | { status: 'invalid'; errors: readonly PromptInputError[] }
  | { status: 'quality-error'; report: PromptQualityReport }
  | { status: 'ready'; prompt: string; quality: PromptQualityReport };

export interface GuidedOptionalQuestion {
  field: 'context' | 'output';
  question: string;
  explanation: string;
  placeholder: string;
}

export interface GuidedQuestionCopy {
  heading: string;
  introduction: string;
  actionQuestion: string;
  actionPlaceholder: string;
  optionalQuestions: readonly GuidedOptionalQuestion[];
}

export interface RoleOption {
  id: string;
  label: string;
}

export interface CategoryRoleCatalog {
  defaultRoleId: string | null;
  options: readonly RoleOption[];
}

export interface SessionContent {
  guidedAnswers: GuidedAnswers | null;
  quickAnswers: QuickAnswers;
  generatedPrompt: string;
}
