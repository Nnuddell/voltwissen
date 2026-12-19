import { describe, expect, it } from 'vitest';
import { getBuiltInPacks, mergeContentPacks } from '../contentLoader';
import { normalizeSearchText, searchArticles } from '../search';

describe('search', () => {
  const merged = mergeContentPacks(getBuiltInPacks(), []);

  it('normalizes German umlauts, ß and electrical symbols', () => {
    expect(normalizeSearchText('Größe µF Ω')).toBe('groesse uf ohm');
    expect(normalizeSearchText('Phasenverschiebung φ')).toBe('phasenverschiebung phi');
  });

  it('finds RCD, Ohm and 400 V articles reliably', () => {
    const rcdResults = searchArticles('RCD', merged.articles, merged.categoryById);
    expect(rcdResults.length).toBeGreaterThanOrEqual(1);
    expect(rcdResults.some((r) => r.article.id === 'schutzklassen-ls-rcd')).toBe(true);

    const ohmResults = searchArticles('Ohm', merged.articles, merged.categoryById);
    expect(ohmResults[0].article.id).toBe('ohmsches-gesetz');

    const drehstromResults = searchArticles('400 V Stern', merged.articles, merged.categoryById);
    expect(drehstromResults.some((r) => r.article.id === 'drehstrom-stern-dreieck')).toBe(true);
  });

  it('respects category filters and matches umlaut-folded queries', () => {
    const filtered = searchArticles(
      'RCD',
      merged.articles,
      merged.categoryById,
      'bauelemente',
    );
    expect(filtered.length).toBe(0);

    const inGrundlagen = searchArticles(
      'RCD',
      merged.articles,
      merged.categoryById,
      'grundlagen',
    );
    expect(inGrundlagen.some((r) => r.article.id === 'strom-spannung-widerstand')).toBe(true);

    const folded = searchArticles('gross', merged.articles, merged.categoryById);
    expect(folded.length).toBeGreaterThanOrEqual(1);
  });
});
