export type ToolType = 'ChatGPT' | 'Claude' | 'Gemini' | 'Copilot' | 'Perplexity' | 'Notion AI';

export type DifficultyLevel = 'Cơ bản' | 'Trung cấp' | 'Nâng cao';

export interface Category {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  description: string;
  badgeColor: string;
}

export interface PromptVariableOption {
  label: string;
  value: string;
}

export interface PromptVariable {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'number';
  placeholder?: string;
  defaultValue: string | number;
  options?: PromptVariableOption[];
  helpText?: string;
}

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  description: string;
  details?: string[];
  proTip?: string;
}

export interface BeforeAfterComparison {
  context: string;
  before: string;
  after: string;
}

export interface UseCase {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categorySlug: string;
  summary: string;
  targetTool: ToolType;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  tags: string[];
  benefits: string[];
  workflow: WorkflowStep[];
  promptTemplate: {
    templateText: string;
    variables: PromptVariable[];
    sampleOutput: string;
  };
  beforeAfter?: BeforeAfterComparison;
  commonMistakes?: string[];
  copyCount: number;
  likesCount: number;
  isFeatured?: boolean;
}

export interface UserBookmark {
  useCaseId: string;
  savedAt: string;
  customVariables?: Record<string, string | number>;
}
