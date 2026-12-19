import { describe, expect, it } from 'vitest';
import { evaluateCondition, evaluateExpression } from '../mathEval';

describe('mathEval', () => {
  it('handles operator precedence and parentheses', () => {
    expect(evaluateExpression('2 + 3 * 4')).toBe(14);
    expect(evaluateExpression('(2 + 3) * 4')).toBe(20);
    expect(evaluateExpression('10 - 3 - 2')).toBe(5);
    expect(evaluateExpression('20 / 4 * 2')).toBe(10);
  });

  it('handles right-associative power and unary operators', () => {
    expect(evaluateExpression('2^3^2')).toBe(512);
    expect(evaluateExpression('-3 + 5')).toBe(2);
    expect(evaluateExpression('-(2 + 3) * 2')).toBe(-10);
  });

  it('supports variables, constants, functions and scientific notation', () => {
    expect(evaluateExpression('sqrt(3) * U * I * cosphi', { U: 400, I: 10, cosphi: 0.85 })).toBeCloseTo(
      Math.sqrt(3) * 400 * 10 * 0.85,
      6,
    );
    expect(evaluateExpression('2 * pi * 50 * 0.1')).toBeCloseTo(10 * Math.PI, 6);
    expect(evaluateExpression('1e-6 * 1e6')).toBeCloseTo(1, 9);
    expect(evaluateExpression('round(3.14159, 2)')).toBe(3.14);
    expect(evaluateExpression('max(2, 7, 4)')).toBe(7);
  });

  it('evaluates conditions properly', () => {
    expect(evaluateCondition('P_V < P_zu * 0.45', { P_V: 300, P_zu: 1000 })).toBe(true);
    expect(evaluateCondition('P_V < P_zu * 0.45', { P_V: 500, P_zu: 1000 })).toBe(false);
    expect(evaluateCondition('x >= 5', { x: 5 })).toBe(true);
    expect(evaluateCondition('x == 2 + 3', { x: 5 })).toBe(true);
    expect(evaluateCondition('x != 4', { x: 5 })).toBe(true);
  });

  it('rejects invalid expressions and division by zero', () => {
    expect(() => evaluateExpression('10 / 0')).toThrow();
    expect(() => evaluateExpression('unknownVar + 1')).toThrow();
    expect(() => evaluateExpression('alert(1)')).toThrow();
    expect(() => evaluateExpression('2 + (3 * 4')).toThrow();
    expect(() => evaluateExpression('')).toThrow();
  });
});
