import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Play,
  Sparkles,
} from 'lucide-react';
import { CATEGORY_COLOR_CLASSES, CategoryIcon } from '../components/CategoryMeta';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';

export function DashboardPage() {
  const { content, progress } = useApp();

  const totalArticles = content.articles.length;
  const readCount = content.articles.filter((a) => progress.readArticleIds.includes(a.id)).length;
  const readPercent = totalArticles > 0 ? Math.round((readCount / totalArticles) * 100) : 0;

  let totalAttempts = 0;
  let totalCorrect = 0;
  for (const stat of Object.values(progress.questionStats)) {
    totalAttempts += stat.attempts;
    totalCorrect += stat.correct;
  }
  for (const stat of Object.values(progress.calcStats)) {
    totalAttempts += stat.attempts;
    totalCorrect += stat.correct;
  }
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

  const wrongQuestionIds = content.quizQuestions
    .filter((q) => progress.questionStats[q.id]?.lastCorrect === false)
    .map((q) => q.id);

  const bookmarkedArticles = progress.bookmarkedArticleIds
    .map((id) => content.articleById[id])
    .filter(Boolean);

  const recentArticles = progress.recentArticleIds
    .map((id) => content.articleById[id])
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero Progress Card */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6 shadow-lg ring-1 ring-slate-700/60">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 text-amber-300 px-3 py-1 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Ausbildung &amp; Gesellenprüfung
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              Bereit für Elektrotechnik?
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl">
              {totalArticles} Artikel, {content.quizQuestions.length} Prüfungsfragen und{' '}
              {content.calcTemplates.length} Rechenaufgaben – jederzeit 100&nbsp;% offline.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-center min-w-[84px]">
              <div className="text-2xl font-bold text-amber-300">{readPercent}%</div>
              <div className="text-[11px] text-slate-300">Gelesen</div>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-center min-w-[84px]">
              <div className="text-2xl font-bold text-sky-300">
                {accuracy !== null ? `${accuracy}%` : '—'}
              </div>
              <div className="text-[11px] text-slate-300">Trefferquote</div>
            </div>
          </div>
        </div>

        {/* Read progress bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs text-slate-300 mb-1.5">
            <span>Wissensfortschritt</span>
            <span>
              {readCount} von {totalArticles} Artikeln abgeschlossen
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-sky-400 transition-all duration-500"
              style={{ width: `${readPercent}%` }}
            />
          </div>
        </div>

        {/* Quick-Start Buttons */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            onClick={() => navigate('/ueben/session?mode=mixed&cat=all&count=10')}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 text-slate-950 font-semibold py-3 px-4 text-sm hover:bg-amber-300 active:scale-[0.98] transition cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            5-Minuten-Quiz
          </button>
          <button
            onClick={() => navigate('/ueben/session?mode=calc&cat=all&count=5')}
            className="flex items-center justify-center gap-2 rounded-xl bg-white/12 text-white font-semibold py-3 px-4 text-sm hover:bg-white/20 active:scale-[0.98] transition cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Rechentrainer
          </button>
          {wrongQuestionIds.length > 0 ? (
            <button
              onClick={() => navigate('/ueben/session?mode=mistakes&cat=all&count=10')}
              className="flex items-center justify-center gap-2 rounded-xl bg-rose-500/25 text-rose-100 ring-1 ring-rose-400/40 font-semibold py-3 px-4 text-sm hover:bg-rose-500/35 active:scale-[0.98] transition cursor-pointer"
            >
              <AlertCircle className="w-4 h-4" />
              {wrongQuestionIds.length} Fehler üben
            </button>
          ) : (
            <button
              onClick={() => navigate('/wissen')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white/12 text-white font-semibold py-3 px-4 text-sm hover:bg-white/20 active:scale-[0.98] transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Lexikon öffnen
            </button>
          )}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight">Themengebiete</h2>
          <button
            onClick={() => navigate('/wissen')}
            className="text-xs font-semibold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            Alle durchsuchen
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {content.categories.map((cat) => {
            const articles = content.articlesByCategory[cat.id] ?? [];
            const catRead = articles.filter((a) => progress.readArticleIds.includes(a.id)).length;
            const catPct = articles.length > 0 ? Math.round((catRead / articles.length) * 100) : 0;
            const colors = CATEGORY_COLOR_CLASSES[cat.color] ?? CATEGORY_COLOR_CLASSES.amber;

            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/wissen/kategorie/${cat.id}`)}
                className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-amber-400/60 dark:hover:border-amber-500/50 transition shadow-sm cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors.bg} ${colors.text}`}
                  >
                    <CategoryIcon name={cat.icon} className="w-5 h-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm md:text-base leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {cat.shortTitle}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="mt-3.5">
                  <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                    <span>
                      {catRead}/{articles.length} Artikel
                    </span>
                    <span>
                      {(content.questionsByCategory[cat.id] ?? []).length} Fragen ·{' '}
                      {(content.calcTemplatesByCategory[cat.id] ?? []).length} Rechner
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colors.bar} transition-all duration-300`}
                      style={{ width: `${catPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bookmarks & Recent */}
      {(recentArticles.length > 0 || bookmarkedArticles.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentArticles.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Clock className="w-4 h-4 text-sky-500" />
                Zuletzt gelesen
              </div>
              <div className="space-y-1.5">
                {recentArticles.map((art) => {
                  const isRead = progress.readArticleIds.includes(art.id);
                  return (
                    <button
                      key={art.id}
                      onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                      className="w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      <span className="truncate font-medium">{art.title}</span>
                      {isRead && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {bookmarkedArticles.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Bookmark className="w-4 h-4 text-amber-500" />
                Deine Lesezeichen
              </div>
              <div className="space-y-1.5">
                {bookmarkedArticles.slice(0, 4).map((art) => (
                  <button
                    key={art.id}
                    onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                    className="w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <span className="truncate font-medium">{art.title}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
