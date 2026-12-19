import { describe, expect, it } from 'vitest';
import { createDefaultProgress, exportBackupJson, parseBackupJson } from '../storage';
import type { ContentPack } from '../../types/content';

describe('storage backup', () => {
  it('roundtrips progress and custom content packs cleanly', () => {
    const progress = createDefaultProgress();
    progress.readArticleIds = ['ohmsches-gesetz'];
    progress.bookmarkedArticleIds = ['drehstrom-stern-dreieck'];
    progress.settings = { theme: 'dark', fontSize: 'large' };
    progress.questionStats['q-gr-01'] = {
      attempts: 2,
      correct: 1,
      lastCorrect: true,
      lastAnsweredAt: '2026-12-19T12:00:00.000Z',
    };

    const customPack: ContentPack = {
      packId: 'test-custom',
      title: 'Test Paket',
      version: '1.0.0',
      quizQuestions: [
        {
          id: 'q-custom-1',
          categoryId: 'grundlagen',
          difficulty: 'basis',
          question: 'Testfrage?',
          options: ['Ja', 'Nein'],
          correctIndex: 0,
          explanation: 'Darum.',
        },
      ],
    };

    const json = exportBackupJson(progress, [customPack]);
    const parsed = parseBackupJson(json);

    expect(parsed.valid).toBe(true);
    if (parsed.valid) {
      expect(parsed.progress.readArticleIds).toEqual(['ohmsches-gesetz']);
      expect(parsed.progress.settings.theme).toBe('dark');
      expect(parsed.progress.settings.fontSize).toBe('large');
      expect(parsed.customPacks).toHaveLength(1);
      expect(parsed.customPacks[0].packId).toBe('test-custom');
    }
  });

  it('rejects invalid backup files', () => {
    expect(parseBackupJson('not json').valid).toBe(false);
    expect(parseBackupJson(JSON.stringify({ app: 'other', progress: {} })).valid).toBe(false);
    expect(
      parseBackupJson(
        JSON.stringify({ app: 'voltwissen', progress: {}, customPacks: [{ bad: true }] }),
      ).valid,
    ).toBe(false);
  });
});
