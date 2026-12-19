import { validateContentPack } from './contentLoader';
import type { BackupPayload, ContentPack, ProgressState } from '../types/content';

const DB_NAME = 'voltwissen_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';
const KEY_PROGRESS = 'progress';
const KEY_CUSTOM_PACKS = 'custom_packs';

export const PROGRESS_SCHEMA_VERSION = 1;
export const CUSTOM_PACK_ID = 'user-custom-pack';

export function createDefaultProgress(): ProgressState {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    readArticleIds: [],
    bookmarkedArticleIds: [],
    recentArticleIds: [],
    questionStats: {},
    calcStats: {},
    recentSessions: [],
    settings: {
      theme: 'system',
      fontSize: 'normal',
    },
  };
}

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(value, key);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

function lsGet<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(`voltwissen_${key}`);
    if (!raw) return undefined;
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

function lsSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`voltwissen_${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadProgress(): Promise<ProgressState> {
  let raw: Partial<ProgressState> | undefined;
  if (hasIndexedDB()) {
    try {
      raw = await idbGet<Partial<ProgressState>>(KEY_PROGRESS);
    } catch {
      raw = undefined;
    }
  }
  if (!raw) {
    raw = lsGet<Partial<ProgressState>>(KEY_PROGRESS);
  }
  const defaults = createDefaultProgress();
  if (!raw || typeof raw !== 'object') return defaults;

  return {
    version: PROGRESS_SCHEMA_VERSION,
    readArticleIds: Array.isArray(raw.readArticleIds) ? raw.readArticleIds : [],
    bookmarkedArticleIds: Array.isArray(raw.bookmarkedArticleIds) ? raw.bookmarkedArticleIds : [],
    recentArticleIds: Array.isArray(raw.recentArticleIds) ? raw.recentArticleIds : [],
    questionStats: raw.questionStats && typeof raw.questionStats === 'object' ? raw.questionStats : {},
    calcStats: raw.calcStats && typeof raw.calcStats === 'object' ? raw.calcStats : {},
    recentSessions: Array.isArray(raw.recentSessions) ? raw.recentSessions : [],
    settings: {
      theme:
        raw.settings?.theme === 'light' ||
        raw.settings?.theme === 'dark' ||
        raw.settings?.theme === 'system'
          ? raw.settings.theme
          : 'system',
      fontSize: raw.settings?.fontSize === 'large' ? 'large' : 'normal',
    },
  };
}

export async function saveProgress(progress: ProgressState): Promise<void> {
  lsSet(KEY_PROGRESS, progress);
  if (hasIndexedDB()) {
    try {
      await idbSet(KEY_PROGRESS, progress);
    } catch {
      // Fallback already persisted in localStorage
    }
  }
}

export async function loadCustomPacks(): Promise<ContentPack[]> {
  let raw: ContentPack[] | undefined;
  if (hasIndexedDB()) {
    try {
      raw = await idbGet<ContentPack[]>(KEY_CUSTOM_PACKS);
    } catch {
      raw = undefined;
    }
  }
  if (!raw) {
    raw = lsGet<ContentPack[]>(KEY_CUSTOM_PACKS);
  }
  if (!Array.isArray(raw)) return [];
  const valid: ContentPack[] = [];
  for (const item of raw) {
    const res = validateContentPack(item);
    if (res.valid) valid.push(res.pack);
  }
  return valid;
}

export async function saveCustomPacks(packs: ContentPack[]): Promise<void> {
  lsSet(KEY_CUSTOM_PACKS, packs);
  if (hasIndexedDB()) {
    try {
      await idbSet(KEY_CUSTOM_PACKS, packs);
    } catch {
      // Fallback already persisted in localStorage
    }
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
      return await navigator.storage.persist();
    }
  } catch {
    return false;
  }
  return false;
}

export function exportBackupJson(progress: ProgressState, customPacks: ContentPack[]): string {
  const payload: BackupPayload = {
    app: 'voltwissen',
    version: PROGRESS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    progress,
    customPacks,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseBackupJson(
  jsonText: string,
):
  | { valid: true; progress: ProgressState; customPacks: ContentPack[] }
  | { valid: false; errors: string[] } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { valid: false, errors: ['Datei enthält kein gültiges JSON.'] };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { valid: false, errors: ['Backup-Format ist ungültig.'] };
  }

  const obj = parsed as Record<string, unknown>;
  if (obj.app !== 'voltwissen') {
    return {
      valid: false,
      errors: ['Diese Datei ist kein VoltWissen-Backup (Feld "app" != "voltwissen").'],
    };
  }

  const rawProgress = obj.progress;
  if (typeof rawProgress !== 'object' || rawProgress === null || Array.isArray(rawProgress)) {
    return { valid: false, errors: ['Backup enthält keinen gültigen Lernstand ("progress").'] };
  }

  const rp = rawProgress as Partial<ProgressState>;
  const progress: ProgressState = {
    version: PROGRESS_SCHEMA_VERSION,
    readArticleIds: Array.isArray(rp.readArticleIds)
      ? rp.readArticleIds.filter((x): x is string => typeof x === 'string')
      : [],
    bookmarkedArticleIds: Array.isArray(rp.bookmarkedArticleIds)
      ? rp.bookmarkedArticleIds.filter((x): x is string => typeof x === 'string')
      : [],
    recentArticleIds: Array.isArray(rp.recentArticleIds)
      ? rp.recentArticleIds.filter((x): x is string => typeof x === 'string')
      : [],
    questionStats:
      rp.questionStats && typeof rp.questionStats === 'object' && !Array.isArray(rp.questionStats)
        ? rp.questionStats
        : {},
    calcStats:
      rp.calcStats && typeof rp.calcStats === 'object' && !Array.isArray(rp.calcStats)
        ? rp.calcStats
        : {},
    recentSessions: Array.isArray(rp.recentSessions) ? rp.recentSessions : [],
    settings: {
      theme:
        rp.settings?.theme === 'light' ||
        rp.settings?.theme === 'dark' ||
        rp.settings?.theme === 'system'
          ? rp.settings.theme
          : 'system',
      fontSize: rp.settings?.fontSize === 'large' ? 'large' : 'normal',
    },
  };

  const customPacks: ContentPack[] = [];
  const errors: string[] = [];

  if (obj.customPacks !== undefined) {
    if (!Array.isArray(obj.customPacks)) {
      return { valid: false, errors: ['Feld "customPacks" im Backup ist kein Array.'] };
    }
    obj.customPacks.forEach((pack, i) => {
      const res = validateContentPack(pack);
      if (res.valid) {
        customPacks.push(res.pack);
      } else {
        errors.push(`Lernpaket #${i + 1}: ${res.errors.join(', ')}`);
      }
    });
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, progress, customPacks };
}
