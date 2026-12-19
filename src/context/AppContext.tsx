import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { getBuiltInPacks, mergeContentPacks, validateContentPack } from '../lib/contentLoader';
import {
  CUSTOM_PACK_ID,
  createDefaultProgress,
  exportBackupJson,
  loadCustomPacks,
  loadProgress,
  parseBackupJson,
  requestPersistentStorage,
  saveCustomPacks,
  saveProgress,
} from '../lib/storage';
import type {
  AppSettings,
  Article,
  Category,
  ContentPack,
  MergedContent,
  ProgressState,
  QuizQuestion,
  QuizSessionSummary,
} from '../types/content';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface AppContextValue {
  content: MergedContent;
  progress: ProgressState;
  customPacks: ContentPack[];
  hydrated: boolean;
  isOnline: boolean;
  swReady: boolean;
  swNeedRefresh: boolean;
  installPromptAvailable: boolean;
  triggerInstallPrompt: () => Promise<boolean>;
  toggleArticleRead: (articleId: string) => void;
  toggleBookmark: (articleId: string) => void;
  markArticleVisited: (articleId: string) => void;
  recordQuestionAnswer: (questionId: string, correct: boolean) => void;
  recordCalcAnswer: (templateId: string, correct: boolean) => void;
  recordQuizSession: (summary: Omit<QuizSessionSummary, 'id' | 'date'>) => void;
  updateSettings: (partial: Partial<AppSettings>) => void;
  importCustomPackJson: (jsonText: string) => { ok: boolean; message: string; errors?: string[] };
  removeCustomPack: (packId: string) => void;
  upsertCustomCategory: (category: Category) => void;
  upsertCustomArticle: (article: Article) => void;
  deleteCustomArticle: (articleId: string) => void;
  upsertCustomQuestion: (question: QuizQuestion) => void;
  deleteCustomQuestion: (questionId: string) => void;
  exportCustomPackJson: () => string;
  resetProgress: () => void;
  exportFullBackup: () => string;
  importFullBackup: (jsonText: string) => { ok: boolean; message: string; errors?: string[] };
}

const AppContext = createContext<AppContextValue | null>(null);

function applyThemeAndFont(settings: AppSettings): void {
  const root = document.documentElement;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);
  root.classList.toggle('dark', isDark);
  root.classList.toggle('font-large', settings.fontSize === 'large');

  try {
    localStorage.setItem('voltwissen_theme', settings.theme);
    localStorage.setItem('voltwissen_font_size', settings.fontSize);
  } catch {
    // Ignore storage errors
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const builtInPacks = useMemo(() => getBuiltInPacks(), []);
  const [progress, setProgress] = useState<ProgressState>(() => createDefaultProgress());
  const [customPacks, setCustomPacks] = useState<ContentPack[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [swReady, setSwReady] = useState(false);
  const [swNeedRefresh, setSwNeedRefresh] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] = useState<BeforeInstallPromptEvent | null>(
    null,
  );

  // Hydrate stored progress & custom packs
  useEffect(() => {
    let active = true;
    (async () => {
      const [loadedProgress, loadedPacks] = await Promise.all([loadProgress(), loadCustomPacks()]);
      if (!active) return;
      setProgress(loadedProgress);
      setCustomPacks(loadedPacks);
      applyThemeAndFont(loadedProgress.settings);
      setHydrated(true);
      requestPersistentStorage().catch(() => {});
    })();
    return () => {
      active = false;
    };
  }, []);

  // Persist progress whenever it changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    applyThemeAndFont(progress.settings);
    saveProgress(progress).catch(() => {});
  }, [progress, hydrated]);

  // Persist custom packs whenever they change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    saveCustomPacks(customPacks).catch(() => {});
  }, [customPacks, hydrated]);

  // Track system dark mode when theme === 'system'
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (progress.settings.theme === 'system') {
        applyThemeAndFont(progress.settings);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [progress.settings]);

  // Track online/offline status & install prompt
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstallPromptEvent(null);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Register Service Worker
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    try {
      registerSW({
        immediate: true,
        onOfflineReady() {
          setSwReady(true);
        },
        onNeedRefresh() {
          setSwNeedRefresh(true);
        },
      });
      navigator.serviceWorker.ready
        .then(() => setSwReady(true))
        .catch(() => {});
    } catch {
      // Ignore SW registration failure in unsupported contexts
    }
  }, []);

  const content = useMemo(
    () => mergeContentPacks(builtInPacks, customPacks),
    [builtInPacks, customPacks],
  );

  const triggerInstallPrompt = useCallback(async () => {
    if (!installPromptEvent) return false;
    await installPromptEvent.prompt();
    const { outcome } = await installPromptEvent.userChoice;
    setInstallPromptEvent(null);
    return outcome === 'accepted';
  }, [installPromptEvent]);

  const toggleArticleRead = useCallback((articleId: string) => {
    setProgress((prev) => {
      const exists = prev.readArticleIds.includes(articleId);
      return {
        ...prev,
        readArticleIds: exists
          ? prev.readArticleIds.filter((id) => id !== articleId)
          : [...prev.readArticleIds, articleId],
      };
    });
  }, []);

  const toggleBookmark = useCallback((articleId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedArticleIds.includes(articleId);
      return {
        ...prev,
        bookmarkedArticleIds: exists
          ? prev.bookmarkedArticleIds.filter((id) => id !== articleId)
          : [...prev.bookmarkedArticleIds, articleId],
      };
    });
  }, []);

  const markArticleVisited = useCallback((articleId: string) => {
    setProgress((prev) => {
      const next = [articleId, ...prev.recentArticleIds.filter((id) => id !== articleId)].slice(
        0,
        10,
      );
      return { ...prev, recentArticleIds: next };
    });
  }, []);

  const recordQuestionAnswer = useCallback((questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const current = prev.questionStats[questionId];
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            attempts: (current?.attempts ?? 0) + 1,
            correct: (current?.correct ?? 0) + (correct ? 1 : 0),
            lastCorrect: correct,
            lastAnsweredAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const recordCalcAnswer = useCallback((templateId: string, correct: boolean) => {
    setProgress((prev) => {
      const current = prev.calcStats[templateId];
      return {
        ...prev,
        calcStats: {
          ...prev.calcStats,
          [templateId]: {
            attempts: (current?.attempts ?? 0) + 1,
            correct: (current?.correct ?? 0) + (correct ? 1 : 0),
            lastAnsweredAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const recordQuizSession = useCallback((summary: Omit<QuizSessionSummary, 'id' | 'date'>) => {
    setProgress((prev) => ({
      ...prev,
      recentSessions: [
        {
          ...summary,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          date: new Date().toISOString(),
        },
        ...prev.recentSessions,
      ].slice(0, 20),
    }));
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const ensureUserPack = (packs: ContentPack[]): ContentPack => {
    const existing = packs.find((p) => p.packId === CUSTOM_PACK_ID);
    if (existing) return existing;
    return {
      packId: CUSTOM_PACK_ID,
      title: 'Eigene Inhalte',
      description: 'Direkt in der App angelegte Artikel und Quizfragen.',
      version: '1.0.0',
      author: 'Eigene Notizen',
      categories: [],
      articles: [],
      quizQuestions: [],
      calcTemplates: [],
    };
  };

  const replaceUserPack = (packs: ContentPack[], nextUserPack: ContentPack): ContentPack[] => {
    const idx = packs.findIndex((p) => p.packId === CUSTOM_PACK_ID);
    if (idx === -1) return [...packs, nextUserPack];
    const clone = [...packs];
    clone[idx] = nextUserPack;
    return clone;
  };

  const importCustomPackJson = useCallback((jsonText: string) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      return { ok: false, message: 'Die Datei enthält kein gültiges JSON.' };
    }
    const validation = validateContentPack(parsed);
    if (!validation.valid) {
      return {
        ok: false,
        message: 'Das Lernpaket enthält Fehler und wurde nicht importiert.',
        errors: validation.errors,
      };
    }

    const pack = validation.pack;
    setCustomPacks((prev) => {
      const idx = prev.findIndex((p) => p.packId === pack.packId);
      if (idx === -1) return [...prev, pack];
      const next = [...prev];
      next[idx] = pack;
      return next;
    });

    const a = pack.articles?.length ?? 0;
    const q = pack.quizQuestions?.length ?? 0;
    const c = pack.calcTemplates?.length ?? 0;
    return {
      ok: true,
      message: `Lernpaket „${pack.title}“ geladen (${a} Artikel, ${q} Fragen, ${c} Rechenaufgaben).`,
    };
  }, []);

  const removeCustomPack = useCallback((packId: string) => {
    setCustomPacks((prev) => prev.filter((p) => p.packId !== packId));
  }, []);

  const upsertCustomCategory = useCallback((category: Category) => {
    setCustomPacks((prev) => {
      const userPack = ensureUserPack(prev);
      const cats = [...(userPack.categories ?? [])];
      const idx = cats.findIndex((c) => c.id === category.id);
      if (idx === -1) cats.push(category);
      else cats[idx] = category;
      return replaceUserPack(prev, { ...userPack, categories: cats });
    });
  }, []);

  const upsertCustomArticle = useCallback((article: Article) => {
    setCustomPacks((prev) => {
      const userPack = ensureUserPack(prev);
      const articles = [...(userPack.articles ?? [])];
      const idx = articles.findIndex((a) => a.id === article.id);
      if (idx === -1) articles.push(article);
      else articles[idx] = article;
      return replaceUserPack(prev, { ...userPack, articles });
    });
  }, []);

  const deleteCustomArticle = useCallback((articleId: string) => {
    setCustomPacks((prev) => {
      const userPack = ensureUserPack(prev);
      return replaceUserPack(prev, {
        ...userPack,
        articles: (userPack.articles ?? []).filter((a) => a.id !== articleId),
      });
    });
  }, []);

  const upsertCustomQuestion = useCallback((question: QuizQuestion) => {
    setCustomPacks((prev) => {
      const userPack = ensureUserPack(prev);
      const questions = [...(userPack.quizQuestions ?? [])];
      const idx = questions.findIndex((q) => q.id === question.id);
      if (idx === -1) questions.push(question);
      else questions[idx] = question;
      return replaceUserPack(prev, { ...userPack, quizQuestions: questions });
    });
  }, []);

  const deleteCustomQuestion = useCallback((questionId: string) => {
    setCustomPacks((prev) => {
      const userPack = ensureUserPack(prev);
      return replaceUserPack(prev, {
        ...userPack,
        quizQuestions: (userPack.quizQuestions ?? []).filter((q) => q.id !== questionId),
      });
    });
  }, []);

  const exportCustomPackJson = useCallback(() => {
    const userPack = ensureUserPack(customPacks);
    return JSON.stringify(userPack, null, 2);
  }, [customPacks]);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...createDefaultProgress(),
      settings: prev.settings,
    }));
  }, []);

  const exportFullBackup = useCallback(
    () => exportBackupJson(progress, customPacks),
    [progress, customPacks],
  );

  const importFullBackup = useCallback((jsonText: string) => {
    const res = parseBackupJson(jsonText);
    if (!res.valid) {
      return {
        ok: false,
        message: 'Backup konnte nicht eingelesen werden.',
        errors: res.errors,
      };
    }
    setProgress(res.progress);
    setCustomPacks(res.customPacks);
    return {
      ok: true,
      message: 'Backup erfolgreich wiederhergestellt!',
    };
  }, []);

  const value: AppContextValue = {
    content,
    progress,
    customPacks,
    hydrated,
    isOnline,
    swReady,
    swNeedRefresh,
    installPromptAvailable: Boolean(installPromptEvent),
    triggerInstallPrompt,
    toggleArticleRead,
    toggleBookmark,
    markArticleVisited,
    recordQuestionAnswer,
    recordCalcAnswer,
    recordQuizSession,
    updateSettings,
    importCustomPackJson,
    removeCustomPack,
    upsertCustomCategory,
    upsertCustomArticle,
    deleteCustomArticle,
    upsertCustomQuestion,
    deleteCustomQuestion,
    exportCustomPackJson,
    resetProgress,
    exportFullBackup,
    importFullBackup,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp muss innerhalb von <AppProvider> verwendet werden.');
  return ctx;
}
