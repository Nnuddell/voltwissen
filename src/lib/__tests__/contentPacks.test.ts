import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { generateCalcInstance } from '../calcEngine';
import { getBuiltInPacks, mergeContentPacks, validateContentPack } from '../contentLoader';
import { DIAGRAM_IDS } from '../../types/content';

function assertLatexValid(latex: string, context: string) {
  expect(() => {
    katex.renderToString(latex, { throwOnError: true, strict: 'ignore' });
  }, `Invalid KaTeX in ${context}: ${latex}`).not.toThrow();
}

describe('built-in content packs', () => {
  const packs = getBuiltInPacks();

  it('loads all 11 built-in packs and validates each schema', () => {
    expect(packs.length).toBe(11);
    for (const pack of packs) {
      const res = validateContentPack(pack);
      expect(res.valid, `Pack ${pack.packId}: ${!res.valid ? res.errors.join('; ') : ''}`).toBe(
        true,
      );
    }
  });

  it('has globally unique IDs across all packs and valid cross-references', () => {
    const merged = mergeContentPacks(packs, []);
    const catIds = new Set<string>();
    const artIds = new Set<string>();
    const qIds = new Set<string>();
    const calcIds = new Set<string>();

    for (const pack of packs) {
      for (const c of pack.categories ?? []) {
        expect(catIds.has(c.id), `Duplicate category ${c.id}`).toBe(false);
        catIds.add(c.id);
      }
      for (const a of pack.articles ?? []) {
        expect(artIds.has(a.id), `Duplicate article ${a.id}`).toBe(false);
        artIds.add(a.id);
      }
      for (const q of pack.quizQuestions ?? []) {
        expect(qIds.has(q.id), `Duplicate question ${q.id}`).toBe(false);
        qIds.add(q.id);
      }
      for (const ct of pack.calcTemplates ?? []) {
        expect(calcIds.has(ct.id), `Duplicate calcTemplate ${ct.id}`).toBe(false);
        calcIds.add(ct.id);
      }
    }

    for (const a of merged.articles) {
      expect(catIds.has(a.categoryId), `Article ${a.id} references unknown category ${a.categoryId}`).toBe(true);
      for (const sec of a.sections) {
        if (sec.diagramId) {
          expect(DIAGRAM_IDS.includes(sec.diagramId), `Unknown diagram ${sec.diagramId}`).toBe(true);
        }
      }
    }

    for (const q of merged.quizQuestions) {
      expect(catIds.has(q.categoryId), `Question ${q.id} unknown category`).toBe(true);
      if (q.articleId) {
        expect(artIds.has(q.articleId), `Question ${q.id} unknown article ${q.articleId}`).toBe(true);
      }
    }

    for (const ct of merged.calcTemplates) {
      expect(catIds.has(ct.categoryId), `Calc ${ct.id} unknown category`).toBe(true);
      if (ct.articleId) {
        expect(artIds.has(ct.articleId), `Calc ${ct.id} unknown article ${ct.articleId}`).toBe(true);
      }
    }
  });

  it('renders every KaTeX formula cleanly with throwOnError: true', () => {
    const merged = mergeContentPacks(packs, []);

    for (const art of merged.articles) {
      for (const sec of art.sections) {
        for (const f of sec.formulas ?? []) {
          assertLatexValid(f.latex, `article ${art.id}`);
        }
      }
    }

    for (const q of merged.quizQuestions) {
      if (q.latex) {
        assertLatexValid(q.latex, `question ${q.id}`);
      }
    }

    for (const ct of merged.calcTemplates) {
      assertLatexValid(ct.hintLatex, `calc hint ${ct.id}`);
      const inst = generateCalcInstance(ct, () => 0.4);
      for (const step of inst.steps) {
        if (step.latex) {
          assertLatexValid(step.latex, `calc step ${ct.id}`);
        }
      }
    }
  });

  it('rejects malformed imported content packs cleanly', () => {
    const invalid = validateContentPack({
      packId: '',
      title: 'Fehlerhaft',
      version: '1.0.0',
      quizQuestions: [
        {
          id: 'q1',
          categoryId: 'grundlagen',
          difficulty: 'basis',
          question: 'Test?',
          options: ['Nur eine Option'],
          correctIndex: 3,
          explanation: 'Test',
        },
      ],
    });
    expect(invalid.valid).toBe(false);
    if (!invalid.valid) {
      expect(invalid.errors.length).toBeGreaterThanOrEqual(2);
    }
  });
});
