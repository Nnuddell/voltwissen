import katex from 'katex';
import { describe, expect, it } from 'vitest';
import {
  CIRCUIT_SYMBOLS,
  FORMULA_SYMBOLS,
  detectFormulaSymbolsInArticle,
  detectFormulaSymbolsInLatex,
} from '../../content/symbols';
import { getBuiltInPacks, mergeContentPacks } from '../contentLoader';

describe('symbols catalog & detection', () => {
  const merged = mergeContentPacks(getBuiltInPacks(), []);

  it('has unique IDs, valid KaTeX and valid articleId links for all formula symbols', () => {
    const ids = new Set<string>();
    for (const s of FORMULA_SYMBOLS) {
      expect(ids.has(s.id), `Duplicate formula symbol id: ${s.id}`).toBe(false);
      ids.add(s.id);
      expect(() => {
        katex.renderToString(s.latex, { throwOnError: true, strict: 'ignore' });
      }, `Invalid KaTeX for symbol ${s.id}: ${s.latex}`).not.toThrow();
      if (s.articleId) {
        expect(
          Boolean(merged.articleById[s.articleId]),
          `Formula symbol ${s.id} references unknown article ${s.articleId}`,
        ).toBe(true);
      }
    }
  });

  it('has unique IDs and valid articleId links for all circuit symbols', () => {
    const ids = new Set<string>();
    for (const s of CIRCUIT_SYMBOLS) {
      expect(ids.has(s.id), `Duplicate circuit symbol id: ${s.id}`).toBe(false);
      ids.add(s.id);
      if (s.articleId) {
        expect(
          Boolean(merged.articleById[s.articleId]),
          `Circuit symbol ${s.id} references unknown article ${s.articleId}`,
        ).toBe(true);
      }
    }
  });

  it('detects expected symbols in real Elektrotechnik formulas without false positives', () => {
    const etaIds = detectFormulaSymbolsInLatex('\\eta = \\frac{P_{\\text{ab}}}{P_{\\text{zu}}}').map(
      (s) => s.id,
    );
    expect(etaIds).toContain('eta');
    expect(etaIds).not.toContain('A_area');

    const duIds = detectFormulaSymbolsInLatex(
      '\\Delta U = \\frac{\\sqrt{3} \\cdot l \\cdot I \\cdot \\cos\\varphi}{\\gamma \\cdot A}',
    ).map((s) => s.id);
    expect(duIds).toContain('dU');
    expect(duIds).toContain('sqrt3');
    expect(duIds).toContain('l_len');
    expect(duIds).toContain('I');
    expect(duIds).toContain('cosphi');
    expect(duIds).toContain('gamma');
    expect(duIds).toContain('A_area');

    const rcIds = detectFormulaSymbolsInLatex('\\tau = R \\cdot C').map((s) => s.id);
    expect(rcIds).toEqual(expect.arrayContaining(['tau', 'R', 'C']));

    const xlIds = detectFormulaSymbolsInLatex('X_{\\text{L}} = 2 \\cdot \\pi \\cdot f \\cdot L').map(
      (s) => s.id,
    );
    expect(xlIds).toEqual(expect.arrayContaining(['X_L', 'f', 'L']));

    const ikIds = detectFormulaSymbolsInLatex('I_{\\text{K}} = \\frac{U_0}{Z_{\\text{S}}}').map(
      (s) => s.id,
    );
    expect(ikIds).toEqual(expect.arrayContaining(['I_K', 'U', 'Z_S']));

    // Should not match 'U' or 'V' from \text{V}
    const unitOnlyIds = detectFormulaSymbolsInLatex('1\\,\\text{V} = 1\\,\\text{A} \\cdot \\Omega').map(
      (s) => s.id,
    );
    expect(unitOnlyIds).toContain('ohm');
    expect(unitOnlyIds).not.toContain('A_area');
  });

  it('collects symbols across full articles', () => {
    const drehstrom = merged.articleById['drehstrom-stern-dreieck'];
    const ids = detectFormulaSymbolsInArticle(drehstrom).map((s) => s.id);
    expect(ids).toEqual(expect.arrayContaining(['sqrt3', 'U_L', 'cosphi', 'P', 'S']));
  });
});
