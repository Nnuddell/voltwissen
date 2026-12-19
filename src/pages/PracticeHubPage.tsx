import { useState } from 'react';
import {
  AlertCircle,
  Calculator,
  ClipboardCheck,
  Play,
  Shuffle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';

export function PracticeHubPage() {
  const { content, progress } = useApp();
  const [selectedCat, setSelectedCat] = useState('all');
  const [count, setCount] = useState(10);

  const wrongQuestions = content.quizQuestions.filter(
    (q) => progress.questionStats[q.id]?.lastCorrect === false,
  );

  const availableQuestions =
    selectedCat === 'all'
      ? content.quizQuestions.length
      : (content.questionsByCategory[selectedCat] ?? []).length;

  const availableCalcs =
    selectedCat === 'all'
      ? content.calcTemplates.length
      : (content.calcTemplatesByCategory[selectedCat] ?? []).length;

  const start = (mode: 'mixed' | 'quiz' | 'calc' | 'mistakes', overrideCount?: number) => {
    const n = overrideCount ?? count;
    navigate(`/ueben/session?mode=${mode}&cat=${selectedCat}&count=${n}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Üben &amp; Prüfen</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Prüfungsfragen und dynamische Rechenaufgaben mit Schritt-für-Schritt-Lösungsweg.
        </p>
      </div>

      {/* Config Bar */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Themengebiet wählen
            </span>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/60"
            >
              <option value="all">Alle Themengebiete (gemischt)</option>
              {content.categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.shortTitle} ({(content.questionsByCategory[cat.id] ?? []).length} Fragen /{' '}
                  {(content.calcTemplatesByCategory[cat.id] ?? []).length} Rechner)
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Anzahl Aufgaben
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[5, 10, 15, 20].map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={`rounded-xl py-2.5 text-sm font-bold border transition cursor-pointer ${
                    count === n
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Modes */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          onClick={() => start('mixed')}
          disabled={availableQuestions + availableCalcs === 0}
          className="text-left rounded-3xl bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 p-5 shadow-sm hover:brightness-105 active:scale-[0.99] transition cursor-pointer disabled:opacity-50 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950/15">
              <Shuffle className="w-5 h-5" />
            </span>
            <Play className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Prüfungs-Check (Gemischt)</h2>
            <p className="text-xs sm:text-sm text-slate-900/80 mt-1">
              Kombiniert Multiple-Choice-Theorie und dynamische Rechenaufgaben wie in der Prüfung.
            </p>
          </div>
          <div className="text-xs font-bold">
            {availableQuestions} Fragen · {availableCalcs} Rechentypen verfügbar
          </div>
        </button>

        <button
          onClick={() => start('quiz')}
          disabled={availableQuestions === 0}
          className="text-left rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-sky-400/70 active:scale-[0.99] transition cursor-pointer disabled:opacity-50 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <ClipboardCheck className="w-5 h-5" />
            </span>
            <Play className="w-5 h-5 text-slate-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Themen-Quiz (Multiple-Choice)</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Normen, Sicherheit, Schaltungen und Praxiswissen mit sofortiger Erklärung.
            </p>
          </div>
          <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
            {availableQuestions} Fragen verfügbar
          </div>
        </button>

        <button
          onClick={() => start('calc')}
          disabled={availableCalcs === 0}
          className="text-left rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-emerald-400/70 active:scale-[0.99] transition cursor-pointer disabled:opacity-50 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Calculator className="w-5 h-5" />
            </span>
            <Play className="w-5 h-5 text-slate-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Rechentrainer (Dynamisch)</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Immer neue Zahlenwerte, Formel-Hinweis auf Wunsch &amp; kompletter Lösungsweg.
            </p>
          </div>
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {availableCalcs} Aufgabentypen (unendlich variierbar)
          </div>
        </button>

        <button
          onClick={() => start('mistakes', Math.min(20, Math.max(1, wrongQuestions.length)))}
          disabled={wrongQuestions.length === 0}
          className="text-left rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-rose-400/70 active:scale-[0.99] transition cursor-pointer disabled:opacity-60 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-5 h-5" />
            </span>
            {wrongQuestions.length > 0 && <Play className="w-5 h-5 text-rose-500" />}
          </div>
          <div>
            <h2 className="text-lg font-bold">Fehler-Training</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {wrongQuestions.length > 0
                ? 'Wiederhole gezielt alle zuletzt falsch beantworteten Fragen, bis sie sitzen.'
                : 'Aktuell keine offenen Fehler! Sobald du eine Frage falsch beantwortest, erscheint sie hier.'}
            </p>
          </div>
          <div className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            {wrongQuestions.length} offene {wrongQuestions.length === 1 ? 'Frage' : 'Fragen'}
          </div>
        </button>
      </section>

      {/* Recent Sessions */}
      {progress.recentSessions.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-base font-bold">Letzte Übungseinheiten</h2>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
            {progress.recentSessions.slice(0, 5).map((s) => {
              const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
              const modeLabel =
                s.mode === 'mixed'
                  ? 'Prüfungs-Check'
                  : s.mode === 'quiz'
                    ? 'Themen-Quiz'
                    : s.mode === 'calc'
                      ? 'Rechentrainer'
                      : 'Fehler-Training';
              const catLabel =
                s.categoryId === 'all'
                  ? 'Alle Themen'
                  : content.categoryById[s.categoryId]?.shortTitle ?? s.categoryId;
              return (
                <div key={s.id} className="px-4 py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">
                      {modeLabel} · {catLabel}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(s.date).toLocaleDateString('de-DE', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold">
                      {s.correct}/{s.total}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        pct >= 80
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : pct >= 50
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {pct}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
