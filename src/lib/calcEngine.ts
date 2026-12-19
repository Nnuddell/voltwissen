import { evaluateCondition, evaluateExpression } from './mathEval';
import type { CalcInstance, CalcStep, CalcTemplate, CalcVariableSpec } from '../types/content';

export function formatDeNumber(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const factor = 10 ** maxDecimals;
  let rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  if (Object.is(rounded, -0) || Math.abs(rounded) < 1e-12) {
    rounded = 0;
  }
  const fixed = rounded.toFixed(maxDecimals);
  const stripped = maxDecimals > 0 ? fixed.replace(/\.?0+$/, '') : fixed;
  return stripped.replace('.', ',');
}

function sampleVariable(spec: CalcVariableSpec, rng: () => number): number {
  if (Array.isArray(spec.pick) && spec.pick.length > 0) {
    const idx = Math.min(spec.pick.length - 1, Math.floor(rng() * spec.pick.length));
    return spec.pick[idx];
  }

  const min = spec.min ?? 1;
  const max = spec.max ?? min;
  const step = spec.step && spec.step > 0 ? spec.step : 1;
  const count = Math.floor((max - min) / step + 1e-9) + 1;
  const idx = Math.min(Math.max(0, count - 1), Math.floor(rng() * count));
  const raw = min + idx * step;
  // Mitigate float drift such as 0.1 + 0.2 = 0.30000000000000004
  const stepDecimals = (step.toString().split('.')[1] ?? '').length;
  const minDecimals = (min.toString().split('.')[1] ?? '').length;
  const precision = Math.max(stepDecimals, minDecimals);
  return Number(raw.toFixed(precision));
}

function interpolateTemplate(
  text: string,
  values: Record<string, number>,
  defaultDecimals = 2,
): string {
  return text.replace(/\{\{\s*([A-Za-z_][A-Za-z0-9_]*)(?::(\d+))?\s*\}\}/g, (_, key: string, dec?: string) => {
    if (!Object.prototype.hasOwnProperty.call(values, key)) {
      throw new Error(`Unbekannter Platzhalter '{{${key}}}' in Rechenaufgabe`);
    }
    const maxDec = dec !== undefined ? Number(dec) : defaultDecimals;
    return formatDeNumber(values[key], maxDec);
  });
}

function interpolateStep(step: CalcStep, values: Record<string, number>): CalcStep {
  return {
    label: step.label,
    text: step.text !== undefined ? interpolateTemplate(step.text, values) : undefined,
    latex: step.latex !== undefined ? interpolateTemplate(step.latex, values) : undefined,
  };
}

export function generateCalcInstance(
  template: CalcTemplate,
  rng: () => number = Math.random,
): CalcInstance {
  const maxAttempts = 50;
  let lastError: unknown = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const values: Record<string, number> = {};

      for (const [name, spec] of Object.entries(template.variables)) {
        values[name] = sampleVariable(spec, rng);
      }

      if (template.derived) {
        for (const [name, expr] of Object.entries(template.derived)) {
          values[name] = evaluateExpression(expr, values);
        }
      }

      if (template.constraints && template.constraints.length > 0) {
        const allOk = template.constraints.every((cond) => evaluateCondition(cond, values));
        if (!allOk) {
          continue;
        }
      }

      const expected = evaluateExpression(template.answerExpression, values);
      const decimals = template.answerDecimals ?? 2;
      values.answer = expected;

      const tolerancePercent = template.tolerancePercent ?? 2;
      const minAbsoluteTolerance =
        template.minAbsoluteTolerance ?? (Math.abs(expected) < 0.5 ? 0.005 : 0.02);

      const prompt = interpolateTemplate(template.prompt, values);
      const steps = template.steps.map((s) => interpolateStep(s, values));

      return {
        template,
        values,
        prompt,
        expected,
        unit: template.unit,
        decimals,
        tolerancePercent,
        minAbsoluteTolerance,
        steps,
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(
    `Rechenaufgabe "${template.id}" konnte nach ${maxAttempts} Versuchen nicht erzeugt werden: ${
      lastError instanceof Error ? lastError.message : 'Bedingungen nicht erfüllbar'
    }`,
  );
}

export function parseUserNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return null;

  // Handle German thousands/decimal formatting carefully:
  // If both ',' and '.' exist, assume the last separator is the decimal point.
  let normalized = cleaned;
  const lastComma = cleaned.lastIndexOf(',');
  const lastDot = cleaned.lastIndexOf('.');

  if (lastComma !== -1 && lastDot !== -1) {
    if (lastComma > lastDot) {
      normalized = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = cleaned.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    // Reject multiple commas without dots
    if (cleaned.indexOf(',') !== lastComma) return null;
    normalized = cleaned.replace(',', '.');
  } else if (lastDot !== -1) {
    if (cleaned.indexOf('.') !== lastDot) return null;
  }

  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(normalized)) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export interface CalcCheckResult {
  valid: boolean;
  correct: boolean;
  parsedValue: number | null;
  toleranceAbs: number;
  difference: number | null;
}

export function checkCalcAnswer(userInput: string, instance: CalcInstance): CalcCheckResult {
  const parsed = parseUserNumber(userInput);
  if (parsed === null) {
    return {
      valid: false,
      correct: false,
      parsedValue: null,
      toleranceAbs: 0,
      difference: null,
    };
  }

  const toleranceAbs = Math.max(
    Math.abs(instance.expected) * (instance.tolerancePercent / 100),
    instance.minAbsoluteTolerance,
  );
  const difference = Math.abs(parsed - instance.expected);

  return {
    valid: true,
    correct: difference <= toleranceAbs + 1e-12,
    parsedValue: parsed,
    toleranceAbs,
    difference,
  };
}
