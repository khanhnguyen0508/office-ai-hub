import {
  BeforeAfterComparison,
  DifficultyKey,
  PromptVariable,
  ToolType,
  UseCase,
  WorkflowStep,
} from '@/types';

// Row tho tu bang public.use_cases (Supabase) — camelCase se duoc map sang UseCase.
export interface DbUseCaseRow {
  id: string;
  slug: string;
  title: string;
  category_id?: string | null;
  category_slug: string;
  summary: string;
  description?: string | null; // alias cu, fallback cho summary
  target_tool: string;
  difficulty?: string | null;
  estimated_time?: string | null;
  tags?: string[] | null;
  benefits?: string[] | null;
  workflow?: unknown;
  prompt_template?: unknown;
  before_after?: unknown;
  common_mistakes?: unknown;
  copy_count?: number | null;
  likes_count?: number | null;
  is_featured?: boolean | null;
  categories?: { name?: string; slug?: string; icon_name?: string } | null;
}

const TOOL_TYPES: ToolType[] = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Copilot',
  'Perplexity',
  'Notion AI',
];

function mapTool(tool: string): ToolType {
  return TOOL_TYPES.includes(tool as ToolType) ? (tool as ToolType) : 'ChatGPT';
}

function mapDifficultyKey(difficulty: string): DifficultyKey {
  if (difficulty === 'Trung cấp') return 'intermediate';
  if (difficulty === 'Nâng cao') return 'advanced';
  return 'beginner';
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function asWorkflow(value: unknown): WorkflowStep[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((step, idx) => {
      if (!step || typeof step !== 'object') return null;
      const s = step as Record<string, unknown>;
      return {
        stepNumber: typeof s.stepNumber === 'number' ? s.stepNumber : idx + 1,
        title: typeof s.title === 'string' ? s.title : '',
        description: typeof s.description === 'string' ? s.description : '',
        details: asStringArray(s.details),
        proTip: typeof s.proTip === 'string' ? s.proTip : undefined,
      } as WorkflowStep;
    })
    .filter((step): step is WorkflowStep => step !== null && step.title !== '');
}

function asVariables(value: unknown): PromptVariable[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((v, idx) => {
      if (!v || typeof v !== 'object') return null;
      const variable = v as Record<string, unknown>;
      const type =
        variable.type === 'textarea' ||
        variable.type === 'select' ||
        variable.type === 'number'
          ? variable.type
          : 'text';
      return {
        id: typeof variable.id === 'string' ? variable.id : `var-${idx}`,
        label: typeof variable.label === 'string' ? variable.label : '',
        type,
        placeholder:
          typeof variable.placeholder === 'string' ? variable.placeholder : undefined,
        defaultValue:
          typeof variable.defaultValue === 'string' ||
          typeof variable.defaultValue === 'number'
            ? variable.defaultValue
            : '',
        options: Array.isArray(variable.options)
          ? variable.options
              .map((opt) => {
                if (!opt || typeof opt !== 'object') return null;
                const o = opt as Record<string, unknown>;
                return {
                  label: typeof o.label === 'string' ? o.label : '',
                  value: typeof o.value === 'string' ? o.value : '',
                };
              })
              .filter((o): o is { label: string; value: string } => o !== null)
          : undefined,
        helpText:
          typeof variable.helpText === 'string' ? variable.helpText : undefined,
      } as PromptVariable;
    })
    .filter((v): v is PromptVariable => v !== null && v.label !== '');
}

function asPromptTemplate(value: unknown): UseCase['promptTemplate'] {
  const tpl =
    value && typeof value === 'object'
      ? (value as Record<string, unknown>)
      : {};
  return {
    templateText:
      typeof tpl.templateText === 'string' ? tpl.templateText : '',
    variables: asVariables(tpl.variables),
    sampleOutput:
      typeof tpl.sampleOutput === 'string' ? tpl.sampleOutput : '',
  };
}

function asBeforeAfter(value: unknown): BeforeAfterComparison | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const ba = value as Record<string, unknown>;
  if (
    typeof ba.context !== 'string' ||
    typeof ba.before !== 'string' ||
    typeof ba.after !== 'string'
  ) {
    return undefined;
  }
  return { context: ba.context, before: ba.before, after: ba.after };
}

/** Map 1 row tu Supabase `use_cases` sang UseCase type dung cho UI. */
export function mapDbUseCase(row: DbUseCaseRow): UseCase {
  const difficulty = row.difficulty ?? 'Cơ bản';
  const summary = row.summary ?? row.description ?? '';

  return {
    id: `db-${row.id}`,
    slug: row.slug,
    title: row.title,
    categoryId: row.category_id ?? row.category_slug,
    categorySlug: row.category_slug,
    summary,
    targetTool: mapTool(row.target_tool),
    difficulty,
    difficultyKey: mapDifficultyKey(difficulty),
    estimatedTime: row.estimated_time ?? '5 phút',
    tags: asStringArray(row.tags),
    benefits: asStringArray(row.benefits),
    workflow: asWorkflow(row.workflow),
    promptTemplate: asPromptTemplate(row.prompt_template),
    beforeAfter: asBeforeAfter(row.before_after),
    commonMistakes: asStringArray(row.common_mistakes),
    copyCount: row.copy_count ?? 0,
    likesCount: row.likes_count ?? 0,
    isFeatured: row.is_featured ?? false,
  };
}
