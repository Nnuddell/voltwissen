import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { DifficultyBadge } from '../components/CategoryMeta';
import { Formula } from '../components/Formula';
import { useApp } from '../context/AppContext';
import {
  checkCalcAnswer,
  formatDeNumber,
  generateCalcInstance,
} from '../lib/calcEngine';
import { navigate } from '../lib/router';
import type { CalcInstance, QuizQuestion } from '../types/content';

type SessionItem =
  | { kind: 'mc'; question: QuizQuestion }
  | { kind: 'calc'; instance: CalcInstance };

interface AnswerRecord {
  label: string;
  correct: boolean;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function PracticeSessionPage({ query }: { query: URLSearchParams }) {
  const { content, progress, recordQuestionAnswer, recordCalcAnswer, recordQuizSession } = useApp();

  const modeRaw = query.get('mode') ?? 'mixed';
  const mode: 'mixed' | 'quiz' | 'calc' | 'mistakes' =
    modeRaw === 'quiz' || modeRaw === 'calc' || modeRaw === 'mistakes' ? modeRaw : 'mixed';
  const cat = query.get('cat') ?? 'all';
  const articleFilter = query.get('article');
  const count = Math.min(30, Math.max(1, Number(query.get('count') ?? 10) || 10));

  const [sessionSeed, setSessionSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [calcInput, setCalcInput] = useState('');
  const [calcError, setCalcError] = useState<string | null>(null);
  const [calcChecked, setCalcChecked] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const sessionRecordedRef = useRef(false);

  // Snapshot initial mistakes list so answering doesn't remove items mid-session
  const items = useMemo<SessionItem[]>(() => {
    const filterByScope = <T extends { categoryId: string; articleId?: string }>(list: T[]) =>
      list.filter((item) => {
        if (articleFilter && item.articleId !== articleFilter) return false;
        if (cat !== 'all' && item.categoryId !== cat) return false;
        return true;
      });

    const mcPool = shuffle(filterByScope(content.quizQuestions));
    const calcPool = shuffle(filterByScope(content.calcTemplates));

    if (mode === 'mistakes') {
      const mistakes = mcPool.filter((q) => progress.questionStats[q.id]?.lastCorrect === false);
      return mistakes.slice(0, count).map((question) => ({ kind: 'mc', question }));
    }

    if (mode === 'quiz') {
      return mcPool.slice(0, count).map((question) => ({ kind: 'mc', question }));
    }

    if (mode === 'calc') {
      if (calcPool.length === 0) return [];
      const out: SessionItem[] = [];
      for (let i = 0; i < count; i++) {
        const tmpl = calcPool[i % calcPool.length];
        out.push({ kind: 'calc', instance: generateCalcInstance(tmpl) });
      }
      return out;
    }

    // mixed: ~30% calculations when available
    const targetCalc =
      calcPool.length > 0 ? Math.min(Math.max(1, Math.round(count * 0.3)), Math.max(1, count)) : 0;
    const pickedMc = mcPool.slice(0, count - targetCalc).map((question): SessionItem => ({ kind: 'mc', question }));
    const actualCalcCount = Math.min(count - pickedMc.length, Math.max(targetCalc, calcPool.length > 0 ? count - pickedMc.length : 0));
    const pickedCalc: SessionItem[] = [];
    for (let i = 0; i < actualCalcCount && calcPool.length > 0; i++) {
      pickedCalc.push({
        kind: 'calc',
        instance: generateCalcInstance(calcPool[i % calcPool.length]),
      });
    }
    return shuffle([...pickedMc, ...pickedCalc]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionSeed, mode, cat, articleFilter, count]);

  useEffect(() => {
    setIndex(0);
    setSelectedOption(null);
    setCalcInput('');
    setCalcError(null);
    setCalcChecked(null);
    setShowHint(false);
    setResults([]);
    setFinished(false);
    sessionRecordedRef.current = false;
  }, [sessionSeed, mode, cat, articleFilter, count]);

  const current = items[index];
  const [liveInstance, setLiveInstance] = useState<CalcInstance | null>(null);

  useEffect(() => {
    if (current?.kind === 'calc') {
      setLiveInstance(current.instance);
    } else {
      setLiveInstance(null);
    }
    setSelectedOption(null);
    setCalcInput('');
    setCalcError(null);
    setCalcChecked(null);
    setShowHint(false);
  }, [index, current]);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
        <h1 className="text-xl font-bold">Keine passenden Aufgaben gefunden</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {mode === 'mistakes'
            ? 'Aktuell sind keine falsch beantworteten Fragen offen – super!'
            : 'Für diese Auswahl stehen noch keine Aufgaben zur Verfügung.'}
        </p>
        <button
          onClick={() => navigate('/ueben')}
          className="rounded-xl bg-amber-400 text-slate-950 font-semibold px-5 py-2.5 text-sm cursor-pointer"
        >
          Zurück zu Üben
        </button>
      </div>
    );
  }

  const handleSelectMc = (optIdx: number) => {
    if (current.kind !== 'mc' || selectedOption !== null) return;
    setSelectedOption(optIdx);
    const correct = optIdx === current.question.correctIndex;
    recordQuestionAnswer(current.question.id, correct);
    setResults((prev) => [...prev, { label: current.question.question, correct }]);
  };

  const handleCheckCalc = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!liveInstance || calcChecked !== null) return;
    const res = checkCalcAnswer(calcInput, liveInstance);
    if (!res.valid) {
      setCalcError('Bitte gib eine gültige Zahl ein (z. B. 12,5 oder 12.5).');
      return;
    }
    setCalcError(null);
    setCalcChecked(res.correct);
    recordCalcAnswer(liveInstance.template.id, res.correct);
    setResults((prev) => [...prev, { label: liveInstance.template.title, correct: res.correct }]);
  };

  const handleRegenerateCalc = () => {
    if (!liveInstance || calcChecked !== null) return;
    setLiveInstance(generateCalcInstance(liveInstance.template));
    setCalcInput('');
    setCalcError(null);
    setShowHint(false);
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      if (!sessionRecordedRef.current) {
        sessionRecordedRef.current = true;
        const correctTotal = results.filter((r) => r.correct).length;
        recordQuizSession({
          mode,
          categoryId: cat,
          total: results.length,
          correct: correctTotal,
        });
      }
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  if (finished) {
    const correctCount = results.filter((r) => r.correct).length;
    const pct = results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;

    return (
      <div className="space-y-6">
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-7 text-center space-y-4 shadow-lg">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300 mx-auto">
            <Trophy className="w-7 h-7" />
          </span>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold">Runde abgeschlossen!</h1>
            <p className="text-slate-300 text-sm">
              {pct >= 85
                ? 'Starkes Ergebnis – prüfungsreif!'
                : pct >= 60
                  ? 'Gute Basis! Wiederhole die offenen Punkte kurz im Lexikon.'
                  : 'Bleib dran – Fehler sind der schnellste Weg zum Behalten.'}
            </p>
          </div>
          <div className="flex justify-center gap-6 py-2">
            <div>
              <div className="text-3xl font-bold text-amber-300">
                {correctCount}/{results.length}
              </div>
              <div className="text-xs text-slate-300">Richtig</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-sky-300">{pct}%</div>
              <div className="text-xs text-slate-300">Quote</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto pt-2">
            <button
              onClick={() => setSessionSeed((s) => s + 1)}
              className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 text-slate-950 font-semibold py-3 px-4 text-sm hover:bg-amber-300 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Neue Runde starten
            </button>
            <button
              onClick={() => navigate('/ueben')}
              className="flex items-center justify-center gap-2 rounded-xl bg-white/15 text-white font-semibold py-3 px-4 text-sm hover:bg-white/25 cursor-pointer"
            >
              Zur Übersicht
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {results.map((r, i) => (
            <div key={i} className="px-4 py-3 flex items-start gap-3 text-sm">
              {r.correct ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              )}
              <span className="text-slate-700 dark:text-slate-200 line-clamp-2">{r.label}</span>
            </div>
          ))}
        </section>
      </div>
    );
  }

  const progressPct = Math.round(((index + 1) / items.length) * 100);
  const articleId = current.kind === 'mc' ? current.question.articleId : current.instance.template.articleId;
  const relatedArticle = articleId ? content.articleById[articleId] : undefined;
  const difficulty = current.kind === 'mc' ? current.question.difficulty : current.instance.template.difficulty;
  const answered = current.kind === 'mc' ? selectedOption !== null : calcChecked !== null;

  return (
    <div className="space-y-5">
      {/* Top Progress Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>
              Aufgabe {index + 1} / {items.length}
            </span>
            <DifficultyBadge difficulty={difficulty} />
          </div>
          <button
            onClick={() => navigate('/ueben')}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Beenden
          </button>
        </div>
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-sky-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm space-y-5">
        {current.kind === 'mc' ? (
          <>
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Multiple-Choice
              </span>
              <h1 className="text-lg md:text-xl font-bold leading-snug">
                {current.question.question}
              </h1>
              {current.question.latex && (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-3">
                  <Formula latex={current.question.latex} displayMode />
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {current.question.options.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrect = optIdx === current.question.correctIndex;
                let cls =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-amber-400';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    cls =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100';
                  } else if (isSelected) {
                    cls =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100';
                  } else {
                    cls = 'border-slate-200 dark:border-slate-800 opacity-55';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectMc(optIdx)}
                    disabled={selectedOption !== null}
                    className={`w-full text-left rounded-2xl border-2 p-4 text-sm md:text-base font-medium transition flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                className={`rounded-2xl p-4 space-y-2 text-sm border ${
                  selectedOption === current.question.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800'
                    : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'
                }`}
              >
                <div className="font-bold">
                  {selectedOption === current.question.correctIndex
                    ? 'Richtig!'
                    : 'Leider nicht ganz richtig'}
                </div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                  {current.question.explanation}
                </p>
                {relatedArticle && (
                  <button
                    onClick={() => navigate(`/wissen/artikel/${relatedArticle.id}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline pt-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Artikel lesen: {relatedArticle.title}
                  </button>
                )}
              </div>
            )}
          </>
        ) : (
          liveInstance && (
            <>
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Rechenaufgabe · {liveInstance.template.title}
                  </span>
                  {calcChecked === null && (
                    <button
                      type="button"
                      onClick={handleRegenerateCalc}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Neue Zahlen
                    </button>
                  )}
                </div>
                <h1 className="text-base md:text-lg font-bold leading-relaxed">
                  {liveInstance.prompt}
                </h1>
              </div>

              {/* Formula Hint Toggle */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  {showHint ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {showHint ? 'Formel-Hinweis verbergen' : 'Formel-Hinweis anzeigen'}
                </button>
                {showHint && (
                  <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/70 p-3">
                    <Formula latex={liveInstance.template.hintLatex} displayMode />
                  </div>
                )}
              </div>

              {/* Answer Input */}
              <form onSubmit={handleCheckCalc} className="space-y-3">
                <div className="flex gap-2 items-stretch">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      value={calcInput}
                      onChange={(e) => {
                        setCalcInput(e.target.value);
                        if (calcError) setCalcError(null);
                      }}
                      disabled={calcChecked !== null}
                      placeholder="Dein Ergebnis (z. B. 12,5)"
                      className="w-full rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 pr-14 text-base font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500/60 focus:border-amber-500 disabled:opacity-70"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500 dark:text-slate-300">
                      {liveInstance.unit}
                    </span>
                  </div>
                  {calcChecked === null && (
                    <button
                      type="submit"
                      className="rounded-2xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 font-bold px-5 text-sm hover:opacity-90 transition cursor-pointer shrink-0"
                    >
                      Prüfen
                    </button>
                  )}
                </div>
                {calcError && (
                  <div className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {calcError}
                  </div>
                )}
                <div className="text-[11px] text-slate-400">
                  Komma oder Punkt erlaubt · Toleranz ±{liveInstance.tolerancePercent} %
                </div>
              </form>

              {/* Result & Step-by-Step Solution */}
              {calcChecked !== null && (
                <div
                  className={`rounded-2xl p-4 space-y-3 border ${
                    calcChecked
                      ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800'
                      : 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm">
                        {calcChecked ? 'Richtig gerechnet!' : 'Knapp daneben – schau dir den Weg an'}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        Erwartet:{' '}
                        <strong>
                          {formatDeNumber(liveInstance.expected, liveInstance.decimals)}{' '}
                          {liveInstance.unit}
                        </strong>
                      </div>
                    </div>
                    {calcChecked ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </div>

                  <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-3 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Schritt-für-Schritt-Lösungsweg
                    </div>
                    {liveInstance.steps.map((step, sIdx) => (
                      <div key={sIdx} className="text-sm space-y-1">
                        <div className="font-semibold text-xs text-slate-600 dark:text-slate-300">
                          {sIdx + 1}. {step.label}
                        </div>
                        {step.text && (
                          <div className="text-slate-800 dark:text-slate-100">{step.text}</div>
                        )}
                        {step.latex && <Formula latex={step.latex} displayMode />}
                      </div>
                    ))}
                  </div>

                  {relatedArticle && (
                    <button
                      onClick={() => navigate(`/wissen/artikel/${relatedArticle.id}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Grundlagen nachlesen: {relatedArticle.title}
                    </button>
                  )}
                </div>
              )}
            </>
          )
        )}

        {answered && (
          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold py-3.5 text-sm transition cursor-pointer"
          >
            {index + 1 >= items.length ? 'Auswertung anzeigen' : 'Nächste Aufgabe'}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
