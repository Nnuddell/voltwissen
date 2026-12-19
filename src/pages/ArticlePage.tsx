import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  GraduationCap,
  HelpCircle,
  Info,
  Lightbulb,
  X,
} from 'lucide-react';
import { CATEGORY_COLOR_CLASSES, DifficultyBadge } from '../components/CategoryMeta';
import { Formula } from '../components/Formula';
import { ElectroDiagram } from '../components/diagrams/ElectroDiagram';
import {
  detectFormulaSymbolsInArticle,
  detectFormulaSymbolsInLatex,
  type FormulaSymbolItem,
} from '../content/symbols';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';
import type { ArticleCallout, FormulaItem } from '../types/content';

function CalloutBox({ callout }: { callout: ArticleCallout }) {
  const styles: Record<
    ArticleCallout['variant'],
    { wrap: string; icon: React.ReactNode; titleCls: string }
  > = {
    info: {
      wrap: 'bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:border-sky-800/70',
      icon: <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />,
      titleCls: 'text-sky-900 dark:text-sky-200',
    },
    warning: {
      wrap: 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800/70',
      icon: <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />,
      titleCls: 'text-rose-900 dark:text-rose-200',
    },
    exam: {
      wrap: 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-800/70',
      icon: <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
      titleCls: 'text-amber-900 dark:text-amber-200',
    },
    tip: {
      wrap: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800/70',
      icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
      titleCls: 'text-emerald-900 dark:text-emerald-200',
    },
  };
  const s = styles[callout.variant];
  return (
    <div className={`rounded-2xl border p-4 flex gap-3 ${s.wrap}`}>
      {s.icon}
      <div className="space-y-1 text-sm">
        <div className={`font-bold ${s.titleCls}`}>{callout.title}</div>
        <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{callout.body}</p>
      </div>
    </div>
  );
}

function FormulaCard({ item }: { item: FormulaItem }) {
  const symbols = useMemo(() => detectFormulaSymbolsInLatex(item.latex), [item.latex]);
  const [selectedSymbolId, setSelectedSymbolId] = useState<string | null>(null);
  const selected: FormulaSymbolItem | undefined = selectedSymbolId
    ? symbols.find((s) => s.id === selectedSymbolId)
    : undefined;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-2.5">
      {item.label && (
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {item.label}
        </div>
      )}
      <Formula latex={item.latex} displayMode className="text-slate-900 dark:text-slate-100" />
      {item.note && (
        <div className="text-xs text-slate-500 dark:text-slate-400">{item.note}</div>
      )}

      {symbols.length > 0 && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mr-0.5">
              Zeichen:
            </span>
            {symbols.map((sym) => {
              const active = sym.id === selectedSymbolId;
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => setSelectedSymbolId(active ? null : sym.id)}
                  title={`Was bedeutet ${sym.name}?`}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs transition cursor-pointer ${
                    active
                      ? 'border-amber-400 bg-amber-100/80 dark:bg-amber-900/50 text-amber-950 dark:text-amber-100'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-amber-400/70'
                  }`}
                >
                  <Formula latex={sym.latex} className="text-xs" />
                  <span className="text-[10px] text-slate-400 font-semibold">?</span>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 p-3 text-xs space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800">
                    <Formula latex={selected.latex} />
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {selected.name}
                  </span>
                  {selected.unit && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-[11px]">
                      {selected.unit}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSymbolId(null)}
                  aria-label="Erklärung schließen"
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {selected.explanation}
              </p>
              {selected.example && (
                <p className="text-slate-500 dark:text-slate-400">
                  Beispiel: {selected.example}
                </p>
              )}
              <button
                type="button"
                onClick={() => navigate('/wissen/zeichen?tab=formeln')}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 hover:underline pt-0.5 cursor-pointer"
              >
                Alle Zeichen nachschlagen
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ArticlePage({ articleId }: { articleId: string }) {
  const { content, progress, toggleArticleRead, toggleBookmark, markArticleVisited } = useApp();
  const article = content.articleById[articleId];
  const [showSymbolHelp, setShowSymbolHelp] = useState(false);

  const articleSymbols = useMemo(
    () => (article ? detectFormulaSymbolsInArticle(article) : []),
    [article],
  );

  useEffect(() => {
    setShowSymbolHelp(false);
    if (article) {
      markArticleVisited(article.id);
    }
  }, [article?.id, markArticleVisited]);

  if (!article) {
    return (
      <div className="space-y-4 text-center py-12">
        <h1 className="text-xl font-bold">Artikel nicht gefunden</h1>
        <button
          onClick={() => navigate('/wissen')}
          className="rounded-xl bg-amber-500 text-slate-950 font-semibold px-4 py-2 text-sm cursor-pointer"
        >
          Zurück zum Lexikon
        </button>
      </div>
    );
  }

  const category = content.categoryById[article.categoryId];
  const colors = category ? CATEGORY_COLOR_CLASSES[category.color] : CATEGORY_COLOR_CLASSES.amber;
  const isRead = progress.readArticleIds.includes(article.id);
  const isBookmarked = progress.bookmarkedArticleIds.includes(article.id);

  const relatedQuestions = content.quizQuestions.filter((q) => q.articleId === article.id);
  const relatedCalcs = content.calcTemplates.filter((c) => c.articleId === article.id);

  return (
    <article className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => navigate(category ? `/wissen/kategorie/${category.id}` : '/wissen')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {category ? category.shortTitle : 'Lexikon'}
        </button>
        <div className="flex items-center gap-2">
          {articleSymbols.length > 0 && (
            <button
              type="button"
              onClick={() => setShowSymbolHelp((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                showSymbolHelp
                  ? 'bg-sky-50 border-sky-300 text-sky-700 dark:bg-sky-900/40 dark:border-sky-700 dark:text-sky-300'
                  : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Zeichen ({articleSymbols.length})
            </button>
          )}
          <button
            onClick={() => toggleBookmark(article.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-900/40 dark:border-amber-700 dark:text-amber-300'
                : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? 'Gespeichert' : 'Merken'}
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${colors.badge}`}>
              {category.shortTitle}
            </span>
          )}
          <DifficultyBadge difficulty={article.difficulty} />
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            ca. {article.readTimeMinutes} Min.
          </span>
          {article.isCustom && (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              Eigener Artikel
            </span>
          )}
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight">
          {article.title}
        </h1>
        {article.subtitle && (
          <p className="text-base text-slate-500 dark:text-slate-400">{article.subtitle}</p>
        )}

        {/* Key Takeaway Box */}
        <div className="rounded-2xl bg-slate-900 dark:bg-slate-800 text-white p-4 shadow-sm border border-slate-700/60">
          <div className="text-[11px] uppercase tracking-wider font-bold text-amber-300 mb-1">
            Auf einen Blick
          </div>
          <p className="text-sm md:text-base leading-relaxed font-medium">{article.keyTakeaway}</p>
        </div>

        {/* Collapsible Article Symbol Legend */}
        {showSymbolHelp && articleSymbols.length > 0 && (
          <div className="rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/60 dark:bg-sky-950/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                Zeichen &amp; Symbole in diesem Artikel
              </div>
              <button
                type="button"
                onClick={() => navigate('/wissen/zeichen?tab=formeln')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:underline cursor-pointer"
              >
                Komplette Übersicht
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {articleSymbols.map((sym) => (
                <div
                  key={sym.id}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 flex items-start gap-2.5"
                >
                  <span className="shrink-0 min-w-[44px] text-center px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-sm">
                    <Formula latex={sym.latex} />
                  </span>
                  <div className="min-w-0 text-xs space-y-0.5">
                    <div className="font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {sym.name}
                    </div>
                    {sym.unit && (
                      <div className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                        {sym.unit}
                      </div>
                    )}
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {sym.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Sections */}
      <div className="space-y-7">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-3.5">
            <h2 className="text-lg md:text-xl font-bold tracking-tight border-b border-slate-200 dark:border-slate-800 pb-1.5">
              {section.heading}
            </h2>

            {section.paragraphs?.map((p, pIdx) => (
              <p key={pIdx} className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                {p}
              </p>
            ))}

            {section.diagramId && (
              <ElectroDiagram id={section.diagramId} caption={section.diagramCaption} />
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 pl-5 list-disc marker:text-amber-500 text-sm md:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {section.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}

            {section.formulas && section.formulas.length > 0 && (
              <div className="space-y-2.5">
                {section.formulas.map((f, fIdx) => (
                  <FormulaCard key={fIdx} item={f} />
                ))}
              </div>
            )}

            {section.table && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
                {section.table.caption && (
                  <div className="px-4 py-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
                    {section.table.caption}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 py-2.5 align-top text-slate-700 dark:text-slate-200">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {section.callout && <CalloutBox callout={section.callout} />}
          </section>
        ))}
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer Actions */}
      <footer className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm">
        <button
          onClick={() => toggleArticleRead(article.id)}
          className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 px-4 font-semibold text-sm transition cursor-pointer ${
            isRead
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
              : 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 hover:opacity-95'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          {isRead ? 'Als gelesen markiert ✓' : 'Als gelesen markieren'}
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {relatedQuestions.length > 0 && (
            <button
              onClick={() =>
                navigate(`/ueben/session?mode=quiz&cat=${article.categoryId}&article=${article.id}&count=${relatedQuestions.length}`)
              }
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 px-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-amber-500" />
              {relatedQuestions.length} Fragen zu diesem Artikel
            </button>
          )}
          {relatedCalcs.length > 0 && (
            <button
              onClick={() =>
                navigate(`/ueben/session?mode=calc&cat=${article.categoryId}&article=${article.id}&count=${Math.max(3, relatedCalcs.length)}`)
              }
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 px-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-sky-500" />
              Passende Rechenaufgabe
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
