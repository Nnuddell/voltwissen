import { describe, expect, it } from 'vitest';
import {
  checkCalcAnswer,
  formatDeNumber,
  generateCalcInstance,
  parseUserNumber,
} from '../calcEngine';
import { getBuiltInPacks, mergeContentPacks } from '../contentLoader';

describe('calcEngine', () => {
  it('formats numbers with German decimal comma and removes trailing zeros', () => {
    expect(formatDeNumber(12.5, 2)).toBe('12,5');
    expect(formatDeNumber(12.004, 2)).toBe('12');
    expect(formatDeNumber(-0, 2)).toBe('0');
    expect(formatDeNumber(3.14159, 3)).toBe('3,142');
  });

  it('parses German and international number inputs', () => {
    expect(parseUserNumber('12,5')).toBe(12.5);
    expect(parseUserNumber('12.5')).toBe(12.5);
    expect(parseUserNumber('1 200,5')).toBe(1200.5);
    expect(parseUserNumber('1.200,50')).toBe(1200.5);
    expect(parseUserNumber('-0,75')).toBe(-0.75);
    expect(parseUserNumber('abc')).toBeNull();
    expect(parseUserNumber('')).toBeNull();
    expect(parseUserNumber('1,2,3')).toBeNull();
  });

  it('checks answers within percentage tolerance', () => {
    const merged = mergeContentPacks(getBuiltInPacks(), []);
    const ohm = merged.calcTemplates.find((t) => t.id === 'calc-ohm-r')!;
    const inst = generateCalcInstance(ohm, () => 0.5);
    expect(checkCalcAnswer(formatDeNumber(inst.expected, 1), inst).correct).toBe(true);
    expect(checkCalcAnswer(String(inst.expected * 1.015), inst).correct).toBe(true);
    expect(checkCalcAnswer(String(inst.expected * 1.15), inst).correct).toBe(false);
    expect(checkCalcAnswer('kein-wert', inst).valid).toBe(false);
  });

  it('generates 20 valid instances for every built-in calcTemplate without unresolved placeholders', () => {
    const merged = mergeContentPacks(getBuiltInPacks(), []);
    expect(merged.calcTemplates.length).toBeGreaterThanOrEqual(15);

    // Deterministic pseudo-RNG covering the range
    let seed = 42;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (const template of merged.calcTemplates) {
      for (let i = 0; i < 20; i++) {
        const inst = generateCalcInstance(template, rng);
        expect(Number.isFinite(inst.expected), `${template.id} #${i}`).toBe(true);
        expect(inst.prompt).not.toMatch(/\{\{.*\}\}/);
        for (const step of inst.steps) {
          if (step.text) expect(step.text, `${template.id} step text`).not.toMatch(/\{\{.*\}\}/);
          if (step.latex) expect(step.latex, `${template.id} step latex`).not.toMatch(/\{\{.*\}\}/);
        }
      }
    }
  });
});
