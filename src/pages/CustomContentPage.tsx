import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Plus,
  Trash2,
} from 'lucide-react';
import { Formula } from '../components/Formula';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';
import { CUSTOM_PACK_ID } from '../lib/storage';
import type { Article, CategoryColor, Difficulty, QuizQuestion } from '../types/content';

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `eintrag-${Date.now()}`
  );
}

export function CustomContentPage() {
  const {
    content,
    customPacks,
    upsertCustomCategory,
    upsertCustomArticle,
    deleteCustomArticle,
    upsertCustomQuestion,
    deleteCustomQuestion,
    exportCustomPackJson,
  } = useApp();

  const userPack = customPacks.find((p) => p.packId === CUSTOM_PACK_ID);
  const customArticles = userPack?.articles ?? [];
  const customQuestions = userPack?.quizQuestions ?? [];

  const [tab, setTab] = useState<'article' | 'question' | 'category'>('article');
  const [notice, setNotice] = useState<string | null>(null);

  // Article form
  const [artTitle, setArtTitle] = useState('');
  const [artCat, setArtCat] = useState(content.categories[0]?.id ?? 'grundlagen');
  const [artDiff, setArtDiff] = useState<Difficulty>('basis');
  const [artTakeaway, setArtTakeaway] = useState('');
  const [artBody, setArtBody] = useState('');
  const [artFormula, setArtFormula] = useState('');
  const [artTags, setArtTags] = useState('');

  // Question form
  const [qText, setQText] = useState('');
  const [qCat, setQCat] = useState(content.categories[0]?.id ?? 'grundlagen');
  const [qDiff, setQDiff] = useState<Difficulty>('basis');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplain, setQExplain] = useState('');

  // Category form
  const [catTitle, setCatTitle] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catColor, setCatColor] = useState<CategoryColor>('indigo');

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artTakeaway.trim() || !artBody.trim()) return;
    const id = `eigen-${slugify(artTitle)}-${Date.now().toString(36).slice(-4)}`;
    const paragraphs = artBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const article: Article = {
      id,
      categoryId: artCat,
      title: artTitle.trim(),
      difficulty: artDiff,
      readTimeMinutes: Math.max(1, Math.round(artBody.length / 600)),
      tags: artTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      keyTakeaway: artTakeaway.trim(),
      summary: artTakeaway.trim(),
      sections: [
        {
          heading: 'Inhalt',
          paragraphs,
          formulas: artFormula.trim() ? [{ label: 'Wichtige Formel', latex: artFormula.trim() }] : undefined,
        },
      ],
    };

    upsertCustomArticle(article);
    setArtTitle('');
    setArtTakeaway('');
    setArtBody('');
    setArtFormula('');
    setArtTags('');
    flash(`Artikel „${article.title}“ gespeichert und sofort durchsuchbar!`);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const rawOpts = [qOpt0, qOpt1, qOpt2, qOpt3].map((s) => s.trim());
    const filledOpts = rawOpts.filter(Boolean);
    if (!qText.trim() || filledOpts.length < 2 || !qExplain.trim()) return;

    const safeCorrect = Math.min(qCorrect, filledOpts.length - 1);
    const question: QuizQuestion = {
      id: `q-eigen-${Date.now().toString(36)}`,
      categoryId: qCat,
      difficulty: qDiff,
      question: qText.trim(),
      options: filledOpts,
      correctIndex: safeCorrect,
      explanation: qExplain.trim(),
    };

    upsertCustomQuestion(question);
    setQText('');
    setQOpt0('');
    setQOpt1('');
    setQOpt2('');
    setQOpt3('');
    setQCorrect(0);
    setQExplain('');
    flash('Eigene Quizfrage gespeichert und im Üben-Bereich verfügbar!');
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catTitle.trim()) return;
    const id = `cat-${slugify(catTitle)}`;
    upsertCustomCategory({
      id,
      title: catTitle.trim(),
      shortTitle: catTitle.trim().slice(0, 22),
      description: catDesc.trim() || 'Eigenes Themengebiet.',
      icon: 'book-open',
      color: catColor,
      order: content.categories.length + 1,
    });
    setArtCat(id);
    setQCat(id);
    setCatTitle('');
    setCatDesc('');
    flash(`Kategorie „${catTitle.trim()}“ angelegt!`);
  };

  const handleExport = () => {
    const json = exportCustomPackJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meine-inhalte-voltwissen.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    flash('Deine Inhalte wurden als JSON-Lernpaket exportiert.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate('/fortschritt')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Zurück
        </button>
        <button
          onClick={handleExport}
          disabled={customArticles.length + customQuestions.length === 0 && (userPack?.categories?.length ?? 0) === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 font-semibold px-3.5 py-2 text-xs disabled:opacity-40 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Als Lernpaket (.json) exportieren
        </button>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Eigene Inhalte erstellen</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Lege unterwegs eigene Artikel, Formeln, Quizfragen oder Kategorien an – alles bleibt
          lokal offline gespeichert und lässt sich als <code>.json</code>-Paket teilen.
        </p>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800 px-4 py-3 text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {notice}
        </div>
      )}

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: 'article', label: 'Artikel' },
            { id: 'question', label: 'Quizfrage' },
            { id: 'category', label: 'Kategorie' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl py-2.5 text-sm font-semibold border transition cursor-pointer ${
              tab === t.id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Article Form */}
      {tab === 'article' && (
        <form
          onSubmit={handleSaveArticle}
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Titel *</span>
              <input
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="z. B. Stern-Dreieck-Anlauf"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Kategorie</span>
              <select
                value={artCat}
                onChange={(e) => setArtCat(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              >
                {content.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Merksatz / Kurzfassung *
            </span>
            <input
              required
              value={artTakeaway}
              onChange={(e) => setArtTakeaway(e.target.value)}
              placeholder="Die wichtigste Kernaussage in 1–2 Sätzen"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Artikeltext * (Leerzeile trennt Absätze)
            </span>
            <textarea
              required
              rows={5}
              value={artBody}
              onChange={(e) => setArtBody(e.target.value)}
              placeholder="Erkläre hier das Thema in eigenen Worten…"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>

          <div className="space-y-2">
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Optional: Formel in LaTeX (z. B. <code>U = R \cdot I</code>)
              </span>
              <input
                value={artFormula}
                onChange={(e) => setArtFormula(e.target.value)}
                placeholder="P = \sqrt{3} \cdot U \cdot I \cdot \cos\varphi"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base font-mono"
              />
            </label>
            {artFormula.trim() && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
                <div className="text-[11px] text-slate-500 mb-1">Live-Vorschau:</div>
                <Formula latex={artFormula} displayMode />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Schlagwörter (Komma-getrennt)
              </span>
              <input
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                placeholder="Motor, Anlauf, Schütz"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Niveau</span>
              <select
                value={artDiff}
                onChange={(e) => setArtDiff(e.target.value as Difficulty)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              >
                <option value="basis">Basis</option>
                <option value="fortgeschritten">Fortgeschritten</option>
                <option value="pruefung">Prüfung</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold py-3 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Artikel speichern
          </button>
        </form>
      )}

      {/* Question Form */}
      {tab === 'question' && (
        <form
          onSubmit={handleSaveQuestion}
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Kategorie</span>
              <select
                value={qCat}
                onChange={(e) => setQCat(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              >
                {content.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Niveau</span>
              <select
                value={qDiff}
                onChange={(e) => setQDiff(e.target.value as Difficulty)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
              >
                <option value="basis">Basis</option>
                <option value="fortgeschritten">Fortgeschritten</option>
                <option value="pruefung">Prüfung</option>
              </select>
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Frage *</span>
            <textarea
              required
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Wie lautet deine Prüfungsfrage?"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Antwortmöglichkeiten (richtige markieren)
            </span>
            {[
              { val: qOpt0, set: setQOpt0, req: true, label: 'Antwort A *' },
              { val: qOpt1, set: setQOpt1, req: true, label: 'Antwort B *' },
              { val: qOpt2, set: setQOpt2, req: false, label: 'Antwort C (optional)' },
              { val: qOpt3, set: setQOpt3, req: false, label: 'Antwort D (optional)' },
            ].map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correctOption"
                  checked={qCorrect === idx}
                  onChange={() => setQCorrect(idx)}
                  aria-label={`${opt.label} als richtig markieren`}
                  className="w-5 h-5 accent-emerald-600 shrink-0"
                />
                <input
                  required={opt.req}
                  value={opt.val}
                  onChange={(e) => opt.set(e.target.value)}
                  placeholder={opt.label}
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-base"
                />
              </div>
            ))}
          </div>

          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Erklärung zur Lösung *
            </span>
            <textarea
              required
              rows={2}
              value={qExplain}
              onChange={(e) => setQExplain(e.target.value)}
              placeholder="Warum ist diese Antwort richtig?"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Quizfrage speichern
          </button>
        </form>
      )}

      {/* Category Form */}
      {tab === 'category' && (
        <form
          onSubmit={handleSaveCategory}
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
        >
          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Name des neuen Themengebiets *
            </span>
            <input
              required
              value={catTitle}
              onChange={(e) => setCatTitle(e.target.value)}
              placeholder="z. B. Steuerungstechnik / SPS"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Kurzbeschreibung
            </span>
            <input
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="z. B. Logikgatter, Schützschaltungen und LOGO!/S7."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Farbe</span>
            <select
              value={catColor}
              onChange={(e) => setCatColor(e.target.value as CategoryColor)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-base"
            >
              <option value="indigo">Indigo</option>
              <option value="orange">Orange</option>
              <option value="amber">Gelb/Amber</option>
              <option value="sky">Blau</option>
              <option value="emerald">Grün</option>
              <option value="violet">Violett</option>
              <option value="rose">Rot</option>
              <option value="cyan">Türkis</option>
            </select>
          </label>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Kategorie anlegen
          </button>
        </form>
      )}

      {/* Existing Custom Items */}
      {(customArticles.length > 0 || customQuestions.length > 0) && (
        <section className="space-y-3">
          <h2 className="text-base font-bold">Deine gespeicherten Einträge</h2>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {customArticles.map((art) => (
              <div key={art.id} className="px-4 py-3 flex items-center justify-between gap-2">
                <button
                  onClick={() => navigate(`/wissen/artikel/${art.id}`)}
                  className="text-left min-w-0 cursor-pointer"
                >
                  <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                    Artikel
                  </div>
                  <div className="text-sm font-semibold truncate">{art.title}</div>
                </button>
                <button
                  onClick={() => deleteCustomArticle(art.id)}
                  aria-label={`${art.title} löschen`}
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {customQuestions.map((q) => (
              <div key={q.id} className="px-4 py-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                    Quizfrage
                  </div>
                  <div className="text-sm font-medium truncate">{q.question}</div>
                </div>
                <button
                  onClick={() => deleteCustomQuestion(q.id)}
                  aria-label="Quizfrage löschen"
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
