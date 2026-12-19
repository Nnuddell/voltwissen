import type { Article, Category } from '../types/content';

export interface HighlightSegment {
  text: string;
  match: boolean;
}

export interface SearchResult {
  article: Article;
  score: number;
  snippet: string;
  snippetSegments: HighlightSegment[];
  matchedIn: string;
}

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[µμ]/g, 'u')
    .replace(/ω/g, 'ohm')
    .replace(/φ/g, 'phi')
    .replace(/τ/g, 'tau')
    .replace(/η/g, 'eta')
    .replace(/δ/g, 'delta')
    .replace(/√/g, 'wurzel ')
    .replace(/\s+/g, ' ')
    .trim();
}

function collectArticleBodyText(article: Article): string {
  const parts: string[] = [];
  for (const section of article.sections) {
    parts.push(section.heading);
    if (section.paragraphs) parts.push(...section.paragraphs);
    if (section.bullets) parts.push(...section.bullets);
    if (section.formulas) {
      for (const f of section.formulas) {
        if (f.label) parts.push(f.label);
        parts.push(f.latex.replace(/\\[a-zA-Z]+/g, ' '));
        if (f.note) parts.push(f.note);
      }
    }
    if (section.table) {
      if (section.table.caption) parts.push(section.table.caption);
      parts.push(...section.table.headers);
      for (const row of section.table.rows) parts.push(...row);
    }
    if (section.callout) {
      parts.push(section.callout.title, section.callout.body);
    }
  }
  return parts.join(' · ');
}

function buildHighlightSegments(text: string, tokens: string[]): HighlightSegment[] {
  if (!text || tokens.length === 0) {
    return [{ text, match: false }];
  }

  // Case-insensitive match directly on original text (plus umlaut alternatives)
  const escaped = tokens
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) =>
      t
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/ae/gi, '(?:ae|ä)')
        .replace(/oe/gi, '(?:oe|ö)')
        .replace(/ue/gi, '(?:ue|ü)')
        .replace(/ss/gi, '(?:ss|ß)'),
    );

  if (escaped.length === 0) {
    return [{ text, match: false }];
  }

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const segments: HighlightSegment[] = [];
  let lastIndex = 0;

  for (const m of text.matchAll(regex)) {
    const start = m.index ?? 0;
    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), match: false });
    }
    segments.push({ text: m[0], match: true });
    lastIndex = start + m[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), match: false });
  }

  return segments.length > 0 ? segments : [{ text, match: false }];
}

function makeSnippet(text: string, tokens: string[], maxLength = 150): string {
  const norm = normalizeSearchText(text);
  let firstPos = -1;

  for (const token of tokens) {
    const idx = norm.indexOf(token);
    if (idx !== -1 && (firstPos === -1 || idx < firstPos)) {
      firstPos = idx;
    }
  }

  if (firstPos === -1 || text.length <= maxLength) {
    return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
  }

  // Map approximate normalized position back to original text
  const approxStart = Math.max(0, Math.min(text.length - 1, firstPos) - 45);
  const start = approxStart > 0 ? text.indexOf(' ', approxStart) + 1 || approxStart : 0;
  const end = Math.min(text.length, start + maxLength);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
}

export function searchArticles(
  query: string,
  articles: Article[],
  categoryById: Record<string, Category>,
  categoryFilter = 'all',
): SearchResult[] {
  const normalizedQuery = normalizeSearchText(query);
  const tokens = normalizedQuery.split(' ').filter((t) => t.length > 0);
  if (tokens.length === 0) return [];

  const results: SearchResult[] = [];

  for (const article of articles) {
    if (categoryFilter !== 'all' && article.categoryId !== categoryFilter) {
      continue;
    }

    const categoryTitle = categoryById[article.categoryId]?.title ?? '';
    const titleNorm = normalizeSearchText(article.title);
    const subtitleNorm = normalizeSearchText(article.subtitle ?? '');
    const tagsNorm = normalizeSearchText(article.tags.join(' '));
    const summaryNorm = normalizeSearchText(article.summary);
    const takeawayNorm = normalizeSearchText(article.keyTakeaway);
    const bodyText = collectArticleBodyText(article);
    const bodyNorm = normalizeSearchText(bodyText);
    const catNorm = normalizeSearchText(categoryTitle);

    const combined = `${titleNorm} ${subtitleNorm} ${tagsNorm} ${summaryNorm} ${takeawayNorm} ${bodyNorm} ${catNorm}`;
    const allMatch = tokens.every((tok) => combined.includes(tok));
    if (!allMatch) continue;

    let score = 0;
    let matchedIn = 'Inhalt';

    for (const tok of tokens) {
      if (titleNorm.includes(tok)) {
        score += 12;
        matchedIn = 'Titel';
      }
      if (tagsNorm.includes(tok)) {
        score += 8;
        if (matchedIn === 'Inhalt') matchedIn = 'Schlagwort';
      }
      if (subtitleNorm.includes(tok)) score += 6;
      if (takeawayNorm.includes(tok)) score += 5;
      if (summaryNorm.includes(tok)) score += 4;
      if (catNorm.includes(tok)) score += 2;
      if (bodyNorm.includes(tok)) score += 2;
    }

    if (titleNorm.startsWith(normalizedQuery)) {
      score += 10;
    }

    const snippetSource =
      tokens.some((tok) => summaryNorm.includes(tok))
        ? article.summary
        : tokens.some((tok) => takeawayNorm.includes(tok))
          ? article.keyTakeaway
          : bodyText;

    const snippet = makeSnippet(snippetSource, tokens);
    const snippetSegments = buildHighlightSegments(snippet, tokens);

    results.push({
      article,
      score,
      snippet,
      snippetSegments,
      matchedIn,
    });
  }

  return results.sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title, 'de'));
}
