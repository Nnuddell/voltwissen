import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
} from 'lucide-react';
import { CATEGORY_COLOR_CLASSES, CategoryIcon, DifficultyBadge } from '../components/CategoryMeta';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';

export function CategoryPage({ categoryId }: { categoryId: string }) {
  const { content, progress } = useApp();
  const category = content.categoryById[categoryId];

  if (!category) {
    return (
      <div className="space-y-4 text-center py-12">
        <h1 className="text-xl font-bold">Kategorie nicht gefunden</h1>
        <button
          onClick={() => navigate('/wissen')}
          className="rounded-xl bg-amber-500 text-slate-950 font-semibold px-4 py-2 text-sm cursor-pointer"
        >
          Zurück zum Lexikon
        </button>
      </div>
    );
  }

  const articles = content.articlesByCategory[categoryId] ?? [];
  const questions = content.questionsByCategory[categoryId] ?? [];
  const calcs = content.calcTemplatesByCategory[categoryId] ?? [];
  const colors = CATEGORY_COLOR_CLASSES[category.color] ?? CATEGORY_COLOR_CLASSES.amber;

  return (
    <div className="space-y-5">
      <button
        onClick={() => navigate('/wissen')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Alle Themengebiete
      </button>

      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-4">
        <div className="flex items-start gap-4">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${colors.bg} ${colors.text}`}>
            <CategoryIcon name={category.icon} className="w-6 h-6" />
          </span>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">{category.title}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{category.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {questions.length > 0 && (
            <button
              onClick={() => navigate(`/ueben/session?mode=quiz&cat=${category.id}&count=${Math.min(10, questions.length)}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-4 py-2.5 text-sm transition cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              Themen-Quiz ({questions.length} Fragen)
            </button>
          )}
          {calcs.length > 0 && (
            <button
              onClick={() => navigate(`/ueben/session?mode=calc&cat=${category.id}&count=${Math.min(5, Math.max(3, calcs.length))}`)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold px-4 py-2.5 text-sm transition cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              Rechentrainer ({calcs.length} Typen)
            </button>
          )}
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-base font-bold">Artikel ({articles.length})</h2>
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-sm text-center text-slate-500 dark:text-slate-400">
            In dieser Kategorie gibt es noch keine Artikel.
          </div>
        ) : (
          articles.map((art) => {
            const isRead = progress.readArticleIds.includes(art.id);
            const isBookmarked = progress.bookmarkedArticleIds.includes(art.id);
            return (
              <button
                key={art.id}
                onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-amber-400/70 transition shadow-sm flex items-start justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-base">{art.title}</h3>
                    {art.isCustom && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300 font-semibold">
                        Eigen
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {art.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                    <DifficultyBadge difficulty={art.difficulty} />
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      {art.readTimeMinutes} Min.
                    </span>
                    {isRead && (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Gelesen
                      </span>
                    )}
                    {isBookmarked && (
                      <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    )}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
              </button>
            );
          })
        )}
      </section>
    </div>
  );
}
