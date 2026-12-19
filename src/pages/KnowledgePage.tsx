import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  PlusCircle,
  Search,
  Shapes,
  X,
} from 'lucide-react';
import { CIRCUIT_SYMBOLS, FORMULA_SYMBOLS } from '../content/symbols';
import { CATEGORY_COLOR_CLASSES, CategoryIcon, DifficultyBadge } from '../components/CategoryMeta';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';
import { searchArticles } from '../lib/search';

export function KnowledgePage({ initialFocusSearch = false }: { initialFocusSearch?: boolean }) {
  const { content, progress } = useApp();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialFocusSearch) {
      inputRef.current?.focus();
    }
  }, [initialFocusSearch]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const results = searchArticles(query, content.articles, content.categoryById, categoryFilter);
    return onlyBookmarks
      ? results.filter((r) => progress.bookmarkedArticleIds.includes(r.article.id))
      : results;
  }, [query, content.articles, content.categoryById, categoryFilter, onlyBookmarks, progress.bookmarkedArticleIds]);

  const bookmarkedArticles = useMemo(
    () =>
      content.articles.filter(
        (a) =>
          progress.bookmarkedArticleIds.includes(a.id) &&
          (categoryFilter === 'all' || a.categoryId === categoryFilter),
      ),
    [content.articles, progress.bookmarkedArticleIds, categoryFilter],
  );

  const isSearching = query.trim().length > 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Wissens-Lexikon</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Durchsuche {content.articles.length} Artikel, Formeln und Begriffe komplett offline.
          </p>
        </div>
        <button
          onClick={() => navigate('/eigene-inhalte')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-3.5 py-2.5 transition cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          Eigener Inhalt
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suche z. B. RCD, URI, Stern, 400 V, cos φ, Farbcode…"
          className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-11 pr-10 py-3 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-500"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            aria-label="Suche leeren"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick access: Symbols & Formula Signs */}
      <button
        type="button"
        onClick={() => navigate('/wissen/zeichen')}
        className="w-full text-left rounded-2xl border border-amber-300/80 dark:border-amber-700/70 bg-gradient-to-r from-amber-50 to-sky-50 dark:from-amber-950/35 dark:to-sky-950/35 p-4 flex items-center justify-between gap-3 hover:border-amber-400 transition shadow-sm cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/25 text-amber-700 dark:text-amber-300">
            <Shapes className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="font-bold text-sm sm:text-base">Zeichen &amp; Symbole nachschlagen</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
              {CIRCUIT_SYMBOLS.length} Schaltzeichen &amp; {FORMULA_SYMBOLS.length} Formelzeichen (U, η, τ, φ, γ, Ω …) zum Antippen
            </p>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
      </button>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            categoryFilter === 'all'
              ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
          }`}
        >
          Alle
        </button>
        <button
          onClick={() => setOnlyBookmarks((v) => !v)}
          className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            onlyBookmarks
              ? 'bg-amber-500 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          Lesezeichen ({progress.bookmarkedArticleIds.length})
        </button>
        {content.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(cat.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              categoryFilter === cat.id
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cat.shortTitle}
          </button>
        ))}
      </div>

      {/* Results View */}
      {isSearching ? (
        <div className="space-y-3">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {searchResults.length} {searchResults.length === 1 ? 'Treffer' : 'Treffer'} für „{query}“
          </div>
          {searchResults.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-2">
              <div className="font-semibold">Keine Artikel gefunden</div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Probiere einen kürzeren Begriff (z. B. „Ohm“, „RCD“, „Trafo“) oder entferne den
                Kategorie-Filter.
              </p>
            </div>
          ) : (
            searchResults.map(({ article, snippetSegments, matchedIn }) => {
              const cat = content.categoryById[article.categoryId];
              const isRead = progress.readArticleIds.includes(article.id);
              const colors = cat ? CATEGORY_COLOR_CLASSES[cat.color] : CATEGORY_COLOR_CLASSES.amber;
              return (
                <button
                  key={article.id}
                  onClick={() => navigate(`/wissen/artikel/${article.id}`)}
                  className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-amber-400/70 transition shadow-sm cursor-pointer space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {cat && (
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${colors.badge}`}>
                          {cat.shortTitle}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">Treffer in {matchedIn}</span>
                    </div>
                    {isRead && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Gelesen
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-base">{article.title}</div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {snippetSegments.map((seg, i) =>
                      seg.match ? (
                        <mark
                          key={i}
                          className="bg-amber-200/80 dark:bg-amber-500/35 text-slate-900 dark:text-amber-100 rounded px-0.5"
                        >
                          {seg.text}
                        </mark>
                      ) : (
                        <span key={i}>{seg.text}</span>
                      ),
                    )}
                  </p>
                </button>
              );
            })
          )}
        </div>
      ) : onlyBookmarks ? (
        <div className="space-y-3">
          {bookmarkedArticles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Noch keine Lesezeichen gesetzt. Tippe in einem Artikel oben rechts auf das
              Lesezeichen-Symbol.
            </div>
          ) : (
            bookmarkedArticles.map((art) => (
              <button
                key={art.id}
                onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3 hover:border-amber-400/70 transition cursor-pointer"
              >
                <div className="min-w-0 space-y-1">
                  <div className="font-semibold truncate">{art.title}</div>
                  <div className="flex items-center gap-2">
                    <DifficultyBadge difficulty={art.difficulty} />
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {art.readTimeMinutes} Min.
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      ) : categoryFilter !== 'all' ? (
        <div className="space-y-3">
          {(content.articlesByCategory[categoryFilter] ?? []).map((art) => {
            const isRead = progress.readArticleIds.includes(art.id);
            return (
              <button
                key={art.id}
                onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-3 hover:border-amber-400/70 transition cursor-pointer"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold truncate">{art.title}</span>
                    {art.isCustom && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300 font-semibold">
                        Eigen
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {art.summary}
                  </p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <DifficultyBadge difficulty={art.difficulty} />
                    <span className="text-xs text-slate-400">{art.readTimeMinutes} Min.</span>
                    {isRead && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Gelesen
                      </span>
                    )}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {content.categories.map((cat) => {
            const articles = content.articlesByCategory[cat.id] ?? [];
            const readCount = articles.filter((a) => progress.readArticleIds.includes(a.id)).length;
            const colors = CATEGORY_COLOR_CLASSES[cat.color] ?? CATEGORY_COLOR_CLASSES.amber;
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/wissen/kategorie/${cat.id}`)}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-amber-400/70 transition shadow-sm cursor-pointer flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors.bg} ${colors.text}`}>
                    <CategoryIcon name={cat.icon} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-bold text-base leading-snug">{cat.title}</h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {readCount}/{articles.length} Artikel gelesen
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex-1">
                  {cat.description}
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <span>Öffnen</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
