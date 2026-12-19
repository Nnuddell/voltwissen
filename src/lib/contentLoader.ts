import { generateCalcInstance } from './calcEngine';
import {
  DIAGRAM_IDS,
  type Article,
  type CalcTemplate,
  type Category,
  type ContentPack,
  type DiagramId,
  type Difficulty,
  type MergedContent,
  type PackSummary,
  type QuizQuestion,
} from '../types/content';

const VALID_DIFFICULTIES: readonly Difficulty[] = ['basis', 'fortgeschritten', 'pruefung'];
const VALID_COLORS = [
  'amber',
  'sky',
  'emerald',
  'violet',
  'rose',
  'cyan',
  'indigo',
  'orange',
  'teal',
  'lime',
  'fuchsia',
];
const VALID_ICONS = [
  'zap',
  'git-branch',
  'cpu',
  'activity',
  'shield-check',
  'gauge',
  'book-open',
  'wrench',
  'lightbulb',
  'cog',
  'home',
  'sun',
];
const VALID_CALLOUTS = ['info', 'warning', 'exam', 'tip'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

const builtInModules = import.meta.glob<ContentPack>('../content/packs/*.json', {
  eager: true,
  import: 'default',
});

export function getBuiltInPacks(): ContentPack[] {
  return Object.entries(builtInModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, pack]) => pack);
}

export function validateContentPack(
  raw: unknown,
): { valid: true; pack: ContentPack } | { valid: false; errors: string[] } {
  const errors: string[] = [];

  if (!isRecord(raw)) {
    return { valid: false, errors: ['Lernpaket muss ein JSON-Objekt sein.'] };
  }

  if (!isNonEmptyString(raw.packId)) {
    errors.push('Pflichtfeld "packId" fehlt oder ist leer.');
  }
  if (!isNonEmptyString(raw.title)) {
    errors.push('Pflichtfeld "title" fehlt oder ist leer.');
  }
  if (!isNonEmptyString(raw.version)) {
    errors.push('Pflichtfeld "version" fehlt oder ist leer.');
  }

  const seenCategoryIds = new Set<string>();
  if (raw.categories !== undefined) {
    if (!Array.isArray(raw.categories)) {
      errors.push('"categories" muss ein Array sein.');
    } else {
      raw.categories.forEach((cat, idx) => {
        const prefix = `categories[${idx}]`;
        if (!isRecord(cat)) {
          errors.push(`${prefix}: muss ein Objekt sein.`);
          return;
        }
        if (!isNonEmptyString(cat.id)) errors.push(`${prefix}.id fehlt.`);
        else if (seenCategoryIds.has(cat.id)) errors.push(`${prefix}.id "${cat.id}" ist doppelt.`);
        else seenCategoryIds.add(cat.id);

        if (!isNonEmptyString(cat.title)) errors.push(`${prefix}.title fehlt.`);
        if (!isNonEmptyString(cat.shortTitle)) errors.push(`${prefix}.shortTitle fehlt.`);
        if (!isNonEmptyString(cat.description)) errors.push(`${prefix}.description fehlt.`);
        if (!isNonEmptyString(cat.icon) || !VALID_ICONS.includes(cat.icon)) {
          errors.push(`${prefix}.icon ungültig.`);
        }
        if (!isNonEmptyString(cat.color) || !VALID_COLORS.includes(cat.color)) {
          errors.push(`${prefix}.color ungültig.`);
        }
        if (typeof cat.order !== 'number' || !Number.isFinite(cat.order)) {
          errors.push(`${prefix}.order muss eine Zahl sein.`);
        }
      });
    }
  }

  const seenArticleIds = new Set<string>();
  if (raw.articles !== undefined) {
    if (!Array.isArray(raw.articles)) {
      errors.push('"articles" muss ein Array sein.');
    } else {
      raw.articles.forEach((art, idx) => {
        const prefix = `articles[${idx}]`;
        if (!isRecord(art)) {
          errors.push(`${prefix}: muss ein Objekt sein.`);
          return;
        }
        if (!isNonEmptyString(art.id)) errors.push(`${prefix}.id fehlt.`);
        else if (seenArticleIds.has(art.id)) errors.push(`${prefix}.id "${art.id}" ist doppelt.`);
        else seenArticleIds.add(art.id);

        if (!isNonEmptyString(art.categoryId)) errors.push(`${prefix}.categoryId fehlt.`);
        if (!isNonEmptyString(art.title)) errors.push(`${prefix}.title fehlt.`);
        if (!isNonEmptyString(art.difficulty) || !VALID_DIFFICULTIES.includes(art.difficulty as Difficulty)) {
          errors.push(`${prefix}.difficulty muss basis, fortgeschritten oder pruefung sein.`);
        }
        if (typeof art.readTimeMinutes !== 'number' || art.readTimeMinutes <= 0) {
          errors.push(`${prefix}.readTimeMinutes muss > 0 sein.`);
        }
        if (!Array.isArray(art.tags)) errors.push(`${prefix}.tags muss ein Array sein.`);
        if (!isNonEmptyString(art.keyTakeaway)) errors.push(`${prefix}.keyTakeaway fehlt.`);
        if (!isNonEmptyString(art.summary)) errors.push(`${prefix}.summary fehlt.`);
        if (!Array.isArray(art.sections) || art.sections.length === 0) {
          errors.push(`${prefix}.sections muss mindestens einen Abschnitt enthalten.`);
        } else {
          art.sections.forEach((sec, sIdx) => {
            const sp = `${prefix}.sections[${sIdx}]`;
            if (!isRecord(sec)) {
              errors.push(`${sp}: muss ein Objekt sein.`);
              return;
            }
            if (!isNonEmptyString(sec.heading)) errors.push(`${sp}.heading fehlt.`);
            if (sec.diagramId !== undefined && !DIAGRAM_IDS.includes(sec.diagramId as DiagramId)) {
              errors.push(`${sp}.diagramId "${String(sec.diagramId)}" ist unbekannt.`);
            }
            if (sec.callout !== undefined) {
              if (
                !isRecord(sec.callout) ||
                !VALID_CALLOUTS.includes(String(sec.callout.variant)) ||
                !isNonEmptyString(sec.callout.title) ||
                !isNonEmptyString(sec.callout.body)
              ) {
                errors.push(`${sp}.callout ist ungültig.`);
              }
            }
          });
        }
      });
    }
  }

  const seenQuestionIds = new Set<string>();
  if (raw.quizQuestions !== undefined) {
    if (!Array.isArray(raw.quizQuestions)) {
      errors.push('"quizQuestions" muss ein Array sein.');
    } else {
      raw.quizQuestions.forEach((q, idx) => {
        const prefix = `quizQuestions[${idx}]`;
        if (!isRecord(q)) {
          errors.push(`${prefix}: muss ein Objekt sein.`);
          return;
        }
        if (!isNonEmptyString(q.id)) errors.push(`${prefix}.id fehlt.`);
        else if (seenQuestionIds.has(q.id)) errors.push(`${prefix}.id "${q.id}" ist doppelt.`);
        else seenQuestionIds.add(q.id);

        if (!isNonEmptyString(q.categoryId)) errors.push(`${prefix}.categoryId fehlt.`);
        if (!isNonEmptyString(q.difficulty) || !VALID_DIFFICULTIES.includes(q.difficulty as Difficulty)) {
          errors.push(`${prefix}.difficulty ungültig.`);
        }
        if (!isNonEmptyString(q.question)) errors.push(`${prefix}.question fehlt.`);
        if (!Array.isArray(q.options) || q.options.length < 2 || !q.options.every(isNonEmptyString)) {
          errors.push(`${prefix}.options muss mindestens 2 nicht-leere Texte enthalten.`);
        } else if (
          typeof q.correctIndex !== 'number' ||
          !Number.isInteger(q.correctIndex) ||
          q.correctIndex < 0 ||
          q.correctIndex >= q.options.length
        ) {
          errors.push(`${prefix}.correctIndex ist außerhalb des Bereichs.`);
        }
        if (!isNonEmptyString(q.explanation)) errors.push(`${prefix}.explanation fehlt.`);
      });
    }
  }

  const seenCalcIds = new Set<string>();
  if (raw.calcTemplates !== undefined) {
    if (!Array.isArray(raw.calcTemplates)) {
      errors.push('"calcTemplates" muss ein Array sein.');
    } else {
      raw.calcTemplates.forEach((ct, idx) => {
        const prefix = `calcTemplates[${idx}]`;
        if (!isRecord(ct)) {
          errors.push(`${prefix}: muss ein Objekt sein.`);
          return;
        }
        if (!isNonEmptyString(ct.id)) errors.push(`${prefix}.id fehlt.`);
        else if (seenCalcIds.has(ct.id)) errors.push(`${prefix}.id "${ct.id}" ist doppelt.`);
        else seenCalcIds.add(ct.id);

        if (!isNonEmptyString(ct.categoryId)) errors.push(`${prefix}.categoryId fehlt.`);
        if (!isNonEmptyString(ct.difficulty) || !VALID_DIFFICULTIES.includes(ct.difficulty as Difficulty)) {
          errors.push(`${prefix}.difficulty ungültig.`);
        }
        if (!isNonEmptyString(ct.title)) errors.push(`${prefix}.title fehlt.`);
        if (!isNonEmptyString(ct.prompt)) errors.push(`${prefix}.prompt fehlt.`);
        if (!isNonEmptyString(ct.hintLatex)) errors.push(`${prefix}.hintLatex fehlt.`);
        if (typeof ct.unit !== 'string') errors.push(`${prefix}.unit fehlt.`);
        if (!isRecord(ct.variables)) errors.push(`${prefix}.variables muss ein Objekt sein.`);
        if (!isNonEmptyString(ct.answerExpression)) errors.push(`${prefix}.answerExpression fehlt.`);
        if (!Array.isArray(ct.steps) || ct.steps.length === 0) {
          errors.push(`${prefix}.steps muss mindestens einen Lösungsschritt enthalten.`);
        } else {
          // Verify the template can actually generate a valid instance
          try {
            generateCalcInstance(ct as unknown as CalcTemplate, () => 0.5);
          } catch (err) {
            errors.push(
              `${prefix} Formelprüfung fehlgeschlagen: ${
                err instanceof Error ? err.message : String(err)
              }`,
            );
          }
        }
      });
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, pack: raw as unknown as ContentPack };
}

export function mergeContentPacks(
  builtInPacks: ContentPack[],
  customPacks: ContentPack[],
): MergedContent {
  const categoryMap = new Map<string, Category>();
  const articleMap = new Map<string, Article>();
  const questionMap = new Map<string, QuizQuestion>();
  const calcMap = new Map<string, CalcTemplate>();
  const packs: PackSummary[] = [];

  const allEntries: Array<{ pack: ContentPack; isCustom: boolean }> = [
    ...builtInPacks.map((pack) => ({ pack, isCustom: false })),
    ...customPacks.map((pack) => ({ pack, isCustom: true })),
  ];

  for (const { pack, isCustom } of allEntries) {
    const cats = pack.categories ?? [];
    const arts = pack.articles ?? [];
    const qs = pack.quizQuestions ?? [];
    const calcs = pack.calcTemplates ?? [];

    packs.push({
      packId: pack.packId,
      title: pack.title,
      description: pack.description,
      version: pack.version,
      author: pack.author,
      isCustom,
      categoriesCount: cats.length,
      articlesCount: arts.length,
      questionsCount: qs.length,
      calcTemplatesCount: calcs.length,
    });

    for (const cat of cats) {
      if (!categoryMap.has(cat.id) || isCustom) {
        categoryMap.set(cat.id, cat);
      }
    }

    for (const art of arts) {
      articleMap.set(art.id, {
        ...art,
        sourcePackId: pack.packId,
        isCustom,
      });
    }

    for (const q of qs) {
      questionMap.set(q.id, {
        ...q,
        sourcePackId: pack.packId,
        isCustom,
      });
    }

    for (const ct of calcs) {
      calcMap.set(ct.id, {
        ...ct,
        sourcePackId: pack.packId,
        isCustom,
      });
    }
  }

  const categories = Array.from(categoryMap.values()).sort((a, b) => a.order - b.order);
  const articles = Array.from(articleMap.values());
  const quizQuestions = Array.from(questionMap.values());
  const calcTemplates = Array.from(calcMap.values());

  const categoryById: Record<string, Category> = {};
  for (const c of categories) categoryById[c.id] = c;

  const articleById: Record<string, Article> = {};
  const articlesByCategory: Record<string, Article[]> = {};
  for (const a of articles) {
    articleById[a.id] = a;
    if (!articlesByCategory[a.categoryId]) articlesByCategory[a.categoryId] = [];
    articlesByCategory[a.categoryId].push(a);
  }

  const questionsByCategory: Record<string, QuizQuestion[]> = {};
  for (const q of quizQuestions) {
    if (!questionsByCategory[q.categoryId]) questionsByCategory[q.categoryId] = [];
    questionsByCategory[q.categoryId].push(q);
  }

  const calcTemplatesByCategory: Record<string, CalcTemplate[]> = {};
  for (const ct of calcTemplates) {
    if (!calcTemplatesByCategory[ct.categoryId]) calcTemplatesByCategory[ct.categoryId] = [];
    calcTemplatesByCategory[ct.categoryId].push(ct);
  }

  return {
    packs,
    categories,
    articles,
    quizQuestions,
    calcTemplates,
    categoryById,
    articleById,
    articlesByCategory,
    questionsByCategory,
    calcTemplatesByCategory,
  };
}
