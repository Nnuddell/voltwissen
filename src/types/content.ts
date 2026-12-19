export type CategoryIconName =
  | 'zap'
  | 'git-branch'
  | 'cpu'
  | 'activity'
  | 'shield-check'
  | 'gauge'
  | 'book-open'
  | 'wrench'
  | 'lightbulb'
  | 'cog'
  | 'home'
  | 'sun';

export type CategoryColor =
  | 'amber'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'rose'
  | 'cyan'
  | 'indigo'
  | 'orange'
  | 'teal'
  | 'lime'
  | 'fuchsia';

export type DiagramId =
  | 'uri-triangle'
  | 'series-circuit'
  | 'parallel-circuit'
  | 'led-resistor'
  | 'rc-charge-curve'
  | 'sine-wave'
  | 'power-triangle'
  | 'star-delta'
  | 'five-safety-rules'
  | 'tn-cs-network'
  | 'multimeter-measurement'
  | 'circuit-symbols'
  | 'self-holding-circuit'
  | 'logic-gates'
  | 'bathroom-zones'
  | 'install-zones'
  | 'bridge-rectifier'
  | 'pv-wallbox-overview';

export const DIAGRAM_IDS: readonly DiagramId[] = [
  'uri-triangle',
  'series-circuit',
  'parallel-circuit',
  'led-resistor',
  'rc-charge-curve',
  'sine-wave',
  'power-triangle',
  'star-delta',
  'five-safety-rules',
  'tn-cs-network',
  'multimeter-measurement',
  'circuit-symbols',
  'self-holding-circuit',
  'logic-gates',
  'bathroom-zones',
  'install-zones',
  'bridge-rectifier',
  'pv-wallbox-overview',
] as const;

export type Difficulty = 'basis' | 'fortgeschritten' | 'pruefung';

export interface Category {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: CategoryIconName;
  color: CategoryColor;
  order: number;
}

export interface FormulaItem {
  label?: string;
  latex: string;
  note?: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleCallout {
  variant: 'info' | 'warning' | 'exam' | 'tip';
  title: string;
  body: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  formulas?: FormulaItem[];
  table?: ArticleTable;
  callout?: ArticleCallout;
  diagramId?: DiagramId;
  diagramCaption?: string;
}

export interface Article {
  id: string;
  categoryId: string;
  title: string;
  subtitle?: string;
  difficulty: Difficulty;
  readTimeMinutes: number;
  tags: string[];
  keyTakeaway: string;
  summary: string;
  sections: ArticleSection[];
  sourcePackId?: string;
  isCustom?: boolean;
}

export interface QuizQuestion {
  id: string;
  categoryId: string;
  articleId?: string;
  difficulty: Difficulty;
  question: string;
  latex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourcePackId?: string;
  isCustom?: boolean;
}

export interface CalcVariableSpec {
  min?: number;
  max?: number;
  step?: number;
  pick?: number[];
  unit?: string;
}

export interface CalcStep {
  label: string;
  text?: string;
  latex?: string;
}

export interface CalcTemplate {
  id: string;
  categoryId: string;
  articleId?: string;
  difficulty: Difficulty;
  title: string;
  prompt: string;
  hintLatex: string;
  unit: string;
  variables: Record<string, CalcVariableSpec>;
  derived?: Record<string, string>;
  constraints?: string[];
  answerExpression: string;
  answerDecimals?: number;
  tolerancePercent?: number;
  minAbsoluteTolerance?: number;
  steps: CalcStep[];
  sourcePackId?: string;
  isCustom?: boolean;
}

export interface CalcInstance {
  template: CalcTemplate;
  values: Record<string, number>;
  prompt: string;
  expected: number;
  unit: string;
  decimals: number;
  tolerancePercent: number;
  minAbsoluteTolerance: number;
  steps: CalcStep[];
}

export interface ContentPack {
  packId: string;
  title: string;
  description?: string;
  version: string;
  author?: string;
  categories?: Category[];
  articles?: Article[];
  quizQuestions?: QuizQuestion[];
  calcTemplates?: CalcTemplate[];
}

export interface PackSummary {
  packId: string;
  title: string;
  description?: string;
  version: string;
  author?: string;
  isCustom: boolean;
  categoriesCount: number;
  articlesCount: number;
  questionsCount: number;
  calcTemplatesCount: number;
}

export interface MergedContent {
  packs: PackSummary[];
  categories: Category[];
  articles: Article[];
  quizQuestions: QuizQuestion[];
  calcTemplates: CalcTemplate[];
  categoryById: Record<string, Category>;
  articleById: Record<string, Article>;
  articlesByCategory: Record<string, Article[]>;
  questionsByCategory: Record<string, QuizQuestion[]>;
  calcTemplatesByCategory: Record<string, CalcTemplate[]>;
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastAnsweredAt: string;
}

export interface CalcStat {
  attempts: number;
  correct: number;
  lastAnsweredAt: string;
}

export interface QuizSessionSummary {
  id: string;
  date: string;
  mode: 'mixed' | 'quiz' | 'calc' | 'mistakes';
  categoryId: string;
  total: number;
  correct: number;
}

export interface AppSettings {
  theme: 'system' | 'light' | 'dark';
  fontSize: 'normal' | 'large';
}

export interface ProgressState {
  version: number;
  readArticleIds: string[];
  bookmarkedArticleIds: string[];
  recentArticleIds: string[];
  questionStats: Record<string, QuestionStat>;
  calcStats: Record<string, CalcStat>;
  recentSessions: QuizSessionSummary[];
  settings: AppSettings;
}

export interface BackupPayload {
  app: 'voltwissen';
  version: number;
  exportedAt: string;
  progress: ProgressState;
  customPacks: ContentPack[];
}
