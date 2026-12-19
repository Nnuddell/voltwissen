import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Monitor,
  Moon,
  Package,
  PlusCircle,
  RotateCcw,
  Smartphone,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORY_COLOR_CLASSES } from '../components/CategoryMeta';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';

function downloadJson(filename: string, content: string) {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ProgressSettingsPage() {
  const {
    content,
    progress,
    updateSettings,
    importCustomPackJson,
    removeCustomPack,
    resetProgress,
    exportFullBackup,
    importFullBackup,
    installPromptAvailable,
    triggerInstallPrompt,
  } = useApp();

  const packInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string; details?: string[] } | null>(
    null,
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const handlePackUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const res = importCustomPackJson(text);
    setFeedback({ ok: res.ok, text: res.message, details: res.errors });
  };

  const handleBackupUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const res = importFullBackup(text);
    setFeedback({ ok: res.ok, text: res.message, details: res.errors });
  };

  const handleExportBackup = () => {
    const date = new Date().toISOString().slice(0, 10);
    downloadJson(`voltwissen-backup-${date}.json`, exportFullBackup());
    setFeedback({ ok: true, text: 'Backup-Datei wurde heruntergeladen.' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Fortschritt &amp; Einstellungen</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Lernauswertung, Lernpakete erweitern, Backup &amp; Handy-Installation.
        </p>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl border p-4 text-sm space-y-1.5 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
          }`}
        >
          <div className="font-semibold flex items-center gap-2">
            {feedback.ok && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{feedback.text}</span>
          </div>
          {feedback.details && feedback.details.length > 0 && (
            <ul className="list-disc pl-5 text-xs space-y-0.5">
              {feedback.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Progress by Category */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="font-bold text-base">Auswertung nach Themengebiet</h2>
        <div className="space-y-4">
          {content.categories.map((cat) => {
            const articles = content.articlesByCategory[cat.id] ?? [];
            const readCount = articles.filter((a) => progress.readArticleIds.includes(a.id)).length;
            const qs = content.questionsByCategory[cat.id] ?? [];
            const calcs = content.calcTemplatesByCategory[cat.id] ?? [];

            let attempts = 0;
            let correct = 0;
            for (const q of qs) {
              const s = progress.questionStats[q.id];
              if (s) {
                attempts += s.attempts;
                correct += s.correct;
              }
            }
            for (const c of calcs) {
              const s = progress.calcStats[c.id];
              if (s) {
                attempts += s.attempts;
                correct += s.correct;
              }
            }
            const pct = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
            const readPct = articles.length > 0 ? Math.round((readCount / articles.length) * 100) : 0;
            const colors = CATEGORY_COLOR_CLASSES[cat.color] ?? CATEGORY_COLOR_CLASSES.amber;

            return (
              <div key={cat.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm gap-2">
                  <span className="font-semibold truncate">{cat.shortTitle}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                    {readCount}/{articles.length} gelesen · Quiz:{' '}
                    <strong className="text-slate-800 dark:text-slate-100">
                      {pct !== null ? `${pct}%` : '—'}
                    </strong>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${colors.bar}`}
                    style={{ width: `${readPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Content Packs Manager */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-bold text-base flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-500" />
              Lernmaterial &amp; Pakete verwalten
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Importiere neue <code>.json</code>-Lernpakete offline direkt aufs Handy oder lege
              eigene Artikel &amp; Fragen an.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              ref={packInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handlePackUpload}
              className="hidden"
            />
            <button
              onClick={() => packInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold px-3.5 py-2 text-xs transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Paket importieren (.json)
            </button>
            <button
              onClick={() => navigate('/eigene-inhalte')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold px-3.5 py-2 text-xs transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Eigene Inhalte
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          {content.packs.map((pack) => (
            <div key={pack.packId} className="px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm truncate">{pack.title}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-semibold shrink-0 ${
                      pack.isCustom
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {pack.isCustom ? 'Importiert / Eigen' : 'Standard'}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {pack.articlesCount} Artikel · {pack.questionsCount} Fragen ·{' '}
                  {pack.calcTemplatesCount} Rechenaufgaben · v{pack.version}
                </div>
              </div>
              {pack.isCustom && (
                <button
                  onClick={() => {
                    removeCustomPack(pack.packId);
                    setFeedback({ ok: true, text: `Paket „${pack.title}“ entfernt.` });
                  }}
                  aria-label={`Paket ${pack.title} löschen`}
                  className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Appearance Settings */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="font-bold text-base">Darstellung</h2>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Design</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'system', label: 'System', icon: <Monitor className="w-4 h-4" /> },
                { id: 'light', label: 'Hell', icon: <Sun className="w-4 h-4" /> },
                { id: 'dark', label: 'Dunkel', icon: <Moon className="w-4 h-4" /> },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => updateSettings({ theme: opt.id })}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-sm font-semibold border transition cursor-pointer ${
                  progress.settings.theme === opt.id
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Schriftgröße</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'normal', label: 'Normal' },
                { id: 'large', label: 'Groß (besser lesbar)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => updateSettings({ fontSize: opt.id })}
                className={`rounded-xl py-2.5 px-3 text-sm font-semibold border transition cursor-pointer ${
                  progress.settings.fontSize === opt.id
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Install on Phone */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
        <h2 className="font-bold text-base flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-sky-500" />
          Offline auf dem Handy installieren
        </h2>
        {installPromptAvailable && (
          <button
            onClick={() => {
              triggerInstallPrompt().catch(() => {});
            }}
            className="w-full rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3 text-sm cursor-pointer"
          >
            Jetzt als App installieren
          </button>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1">
            <div className="font-bold text-slate-900 dark:text-slate-100">Android (Chrome)</div>
            <p>
              App über HTTPS öffnen → Menü (⋮) → <strong>„App installieren“</strong> bzw. „Zum
              Startbildschirm hinzufügen“. Danach komplett im Flugmodus nutzbar.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1">
            <div className="font-bold text-slate-900 dark:text-slate-100">iPhone (Safari)</div>
            <p>
              App in Safari über HTTPS öffnen → Teilen-Symbol →{' '}
              <strong>„Zum Home-Bildschirm“</strong>. Fertig – alle Inhalte und Formeln laufen
              offline.
            </p>
          </div>
        </div>
      </section>

      {/* Backup & Reset */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="font-bold text-base">Datensicherung &amp; Zurücksetzen</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold px-4 py-2.5 text-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Backup exportieren (JSON)
          </button>
          <input
            ref={backupInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleBackupUpload}
            className="hidden"
          />
          <button
            onClick={() => backupInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Backup einspielen
          </button>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Lernfortschritt zurücksetzen
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                Wirklich gesamten Lernstand löschen? (Eigene Pakete bleiben erhalten)
              </span>
              <button
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setFeedback({ ok: true, text: 'Lernfortschritt wurde zurückgesetzt.' });
                }}
                className="rounded-lg bg-rose-600 text-white font-semibold px-3 py-1.5 cursor-pointer"
              >
                Ja, zurücksetzen
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 cursor-pointer"
              >
                Abbrechen
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
