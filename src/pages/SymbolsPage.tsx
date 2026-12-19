import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  Search,
  Shapes,
  Sigma,
  X,
} from 'lucide-react';
import { Formula } from '../components/Formula';
import { CircuitSymbolIcon } from '../components/diagrams/CircuitSymbolIcon';
import {
  CIRCUIT_GROUP_LABELS,
  CIRCUIT_SYMBOLS,
  FORMULA_GROUP_LABELS,
  FORMULA_SYMBOLS,
  type CircuitSymbolGroup,
  type FormulaSymbolGroup,
} from '../content/symbols';
import { navigate } from '../lib/router';
import { normalizeSearchText } from '../lib/search';

export function SymbolsPage({ query }: { query: URLSearchParams }) {
  const initialTab = query.get('tab') === 'formeln' ? 'formeln' : 'schaltzeichen';
  const [tab, setTab] = useState<'schaltzeichen' | 'formeln'>(initialTab);
  const [search, setSearch] = useState('');
  const [circuitGroup, setCircuitGroup] = useState<'all' | CircuitSymbolGroup>('all');
  const [formulaGroup, setFormulaGroup] = useState<'all' | FormulaSymbolGroup>('all');
  const [quizMode, setQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedCircuitId, setSelectedCircuitId] = useState<string>(CIRCUIT_SYMBOLS[0].id);
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>(FORMULA_SYMBOLS[0].id);

  useEffect(() => {
    const t = query.get('tab');
    if (t === 'formeln' || t === 'schaltzeichen') {
      setTab(t);
    }
  }, [query]);

  const filteredCircuits = useMemo(() => {
    const q = normalizeSearchText(search);
    return CIRCUIT_SYMBOLS.filter((item) => {
      if (circuitGroup !== 'all' && item.group !== circuitGroup) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        `${item.name} ${item.shortName} ${item.codeLetter} ${item.terminals ?? ''} ${item.explanation} ${item.examTip ?? ''}`,
      );
      return q.split(' ').every((tok) => hay.includes(tok));
    });
  }, [search, circuitGroup]);

  const filteredFormulas = useMemo(() => {
    const q = normalizeSearchText(search);
    return FORMULA_SYMBOLS.filter((item) => {
      if (formulaGroup !== 'all' && item.group !== formulaGroup) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        `${item.symbol} ${item.name} ${item.unit ?? ''} ${item.explanation} ${item.example ?? ''}`,
      );
      return q.split(' ').every((tok) => hay.includes(tok));
    });
  }, [search, formulaGroup]);

  const selectedCircuit =
    filteredCircuits.find((c) => c.id === selectedCircuitId) ?? filteredCircuits[0];
  const selectedFormula =
    filteredFormulas.find((f) => f.id === selectedFormulaId) ?? filteredFormulas[0];

  const handleToggleQuizMode = () => {
    setQuizMode((prev) => {
      if (!prev) setRevealedIds({});
      return !prev;
    });
  };

  const handleSelectCircuit = (id: string) => {
    setSelectedCircuitId(id);
    if (quizMode) {
      setRevealedIds((prev) => ({ ...prev, [`c-${id}`]: true }));
    }
  };

  const handleSelectFormula = (id: string) => {
    setSelectedFormulaId(id);
    if (quizMode) {
      setRevealedIds((prev) => ({ ...prev, [`f-${id}`]: true }));
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => navigate('/wissen')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Lexikon
        </button>

        <button
          type="button"
          onClick={handleToggleQuizMode}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
            quizMode
              ? 'bg-amber-400 border-amber-400 text-slate-950'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          {quizMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {quizMode ? 'Lernmodus aktiv (tippen zeigt Lösung)' : 'Zum Lernen abdecken'}
        </button>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Zeichen &amp; Symbole</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tippe ein Zeichen an, um Name, Einheit, Klemmen und Bedeutung sofort zu sehen.
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setTab('schaltzeichen')}
          className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-3 text-sm font-bold border transition cursor-pointer ${
            tab === 'schaltzeichen'
              ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          <Shapes className="w-4 h-4" />
          Schaltzeichen ({CIRCUIT_SYMBOLS.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('formeln')}
          className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-3 text-sm font-bold border transition cursor-pointer ${
            tab === 'formeln'
              ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
          }`}
        >
          <Sigma className="w-4 h-4" />
          Formelzeichen ({FORMULA_SYMBOLS.length})
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            tab === 'schaltzeichen'
              ? 'Suche z. B. Öffner, RCD, Spule, 13–14, Motor…'
              : 'Suche z. B. η, Wirkungsgrad, Tau, cos φ, Omega, γ…'
          }
          className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-11 pr-10 py-3 text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Suche leeren"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Group Chips */}
      {tab === 'schaltzeichen' ? (
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCircuitGroup('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              circuitGroup === 'all'
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Alle
          </button>
          {(Object.keys(CIRCUIT_GROUP_LABELS) as CircuitSymbolGroup[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setCircuitGroup(g)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                circuitGroup === g
                  ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {CIRCUIT_GROUP_LABELS[g]}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFormulaGroup('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              formulaGroup === 'all'
                ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Alle
          </button>
          {(Object.keys(FORMULA_GROUP_LABELS) as FormulaSymbolGroup[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setFormulaGroup(g)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                formulaGroup === g
                  ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {FORMULA_GROUP_LABELS[g]}
            </button>
          ))}
        </div>
      )}

      {/* Circuit Symbols Tab */}
      {tab === 'schaltzeichen' && (
        <div className="space-y-4">
          {filteredCircuits.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
              Kein Schaltzeichen für „{search}“ gefunden.
            </div>
          ) : (
            <>
              {/* Active Detail Panel */}
              {selectedCircuit && (!quizMode || revealedIds[`c-${selectedCircuit.id}`]) && (
                <section className="rounded-3xl border border-amber-300/80 dark:border-amber-700/70 bg-gradient-to-br from-amber-50/90 to-white dark:from-amber-950/35 dark:to-slate-900 p-5 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="w-28 h-20 shrink-0 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 flex items-center justify-center text-slate-900 dark:text-slate-100">
                    <CircuitSymbolIcon id={selectedCircuit.id} className="w-full h-full" />
                  </div>
                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold">{selectedCircuit.name}</h2>
                      <span className="px-2 py-0.5 rounded-full bg-slate-900 text-amber-300 dark:bg-amber-400 dark:text-slate-950 text-[11px] font-bold">
                        Kennbuchstabe: {selectedCircuit.codeLetter}
                      </span>
                      {selectedCircuit.terminals && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium">
                          {selectedCircuit.terminals}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {selectedCircuit.explanation}
                    </p>
                    {selectedCircuit.examTip && (
                      <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                        Prüfungs-Tipp: {selectedCircuit.examTip}
                      </p>
                    )}
                    {selectedCircuit.articleId && (
                      <button
                        type="button"
                        onClick={() => navigate(`/wissen/artikel/${selectedCircuit.articleId}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline pt-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Passenden Artikel öffnen
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </section>
              )}

              {/* Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredCircuits.map((item) => {
                  const active = selectedCircuit?.id === item.id;
                  const hidden = quizMode && !revealedIds[`c-${item.id}`];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectCircuit(item.id)}
                      className={`rounded-2xl border p-3.5 flex flex-col items-center text-center gap-2 transition cursor-pointer ${
                        active && !hidden
                          ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30 ring-2 ring-amber-400/40'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-300'
                      }`}
                    >
                      <CircuitSymbolIcon
                        id={item.id}
                        className="w-full h-14 text-slate-900 dark:text-slate-100"
                      />
                      <div className="space-y-0.5">
                        {hidden ? (
                          <div className="text-xs font-semibold text-slate-400">
                            ? Tippen zum Aufdecken
                          </div>
                        ) : (
                          <>
                            <div className="text-xs font-bold leading-snug">{item.shortName}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              {item.codeLetter}
                            </div>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Formula Symbols Tab */}
      {tab === 'formeln' && (
        <div className="space-y-4">
          {filteredFormulas.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
              Kein Formelzeichen für „{search}“ gefunden.
            </div>
          ) : (
            <>
              {selectedFormula && (!quizMode || revealedIds[`f-${selectedFormula.id}`]) && (
                <section className="rounded-3xl border border-sky-300/80 dark:border-sky-700/70 bg-gradient-to-br from-sky-50/90 to-white dark:from-sky-950/35 dark:to-slate-900 p-5 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="min-w-[92px] h-20 shrink-0 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 flex items-center justify-center text-2xl font-bold">
                    <Formula latex={selectedFormula.latex} />
                  </div>
                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold">{selectedFormula.name}</h2>
                      {selectedFormula.unit && (
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-sky-300 dark:bg-sky-400 dark:text-slate-950 text-[11px] font-bold">
                          {selectedFormula.unit}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {selectedFormula.explanation}
                    </p>
                    {selectedFormula.example && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Beispiel: {selectedFormula.example}
                      </p>
                    )}
                    {selectedFormula.articleId && (
                      <button
                        type="button"
                        onClick={() => navigate(`/wissen/artikel/${selectedFormula.articleId}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline pt-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Passenden Artikel öffnen
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </section>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {filteredFormulas.map((item) => {
                  const active = selectedFormula?.id === item.id;
                  const hidden = quizMode && !revealedIds[`f-${item.id}`];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectFormula(item.id)}
                      className={`rounded-2xl border p-3.5 flex flex-col items-center text-center gap-1.5 transition cursor-pointer ${
                        active && !hidden
                          ? 'border-sky-400 bg-sky-50/70 dark:bg-sky-950/30 ring-2 ring-sky-400/40'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-300'
                      }`}
                    >
                      <div className="h-10 flex items-center justify-center text-xl font-semibold">
                        <Formula latex={item.latex} />
                      </div>
                      {hidden ? (
                        <div className="text-[11px] font-semibold text-slate-400">
                          ? Tippen
                        </div>
                      ) : (
                        <>
                          <div className="text-xs font-bold leading-snug line-clamp-2">
                            {item.name}
                          </div>
                          {item.unit && (
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                              {item.unit}
                            </div>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
