const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

const FUNCTIONS: Record<string, (...args: number[]) => number> = {
  sqrt: (x) => Math.sqrt(x),
  abs: (x) => Math.abs(x),
  round: (x, decimals = 0) => {
    const f = 10 ** decimals;
    return Math.round(x * f) / f;
  },
  floor: (x) => Math.floor(x),
  ceil: (x) => Math.ceil(x),
  min: (...args) => Math.min(...args),
  max: (...args) => Math.max(...args),
  sin: (x) => Math.sin(x),
  cos: (x) => Math.cos(x),
  tan: (x) => Math.tan(x),
  acos: (x) => Math.acos(x),
  atan: (x) => Math.atan(x),
};

type TokenType = 'number' | 'ident' | 'op' | 'lparen' | 'rparen' | 'comma' | 'eof';

interface Token {
  type: TokenType;
  value: string;
}

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen', value: ch });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen', value: ch });
      i++;
      continue;
    }

    if (ch === ',') {
      tokens.push({ type: 'comma', value: ch });
      i++;
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    // Numbers including scientific notation e.g. 1e-6, 2.5E+3
    if (/[0-9]/.test(ch) || (ch === '.' && i + 1 < expr.length && /[0-9]/.test(expr[i + 1]))) {
      let start = i;
      let hasDot = false;
      while (i < expr.length) {
        const c = expr[i];
        if (/[0-9]/.test(c)) {
          i++;
        } else if (c === '.' && !hasDot) {
          hasDot = true;
          i++;
        } else {
          break;
        }
      }
      if (i < expr.length && (expr[i] === 'e' || expr[i] === 'E')) {
        const expStart = i;
        i++;
        if (i < expr.length && (expr[i] === '+' || expr[i] === '-')) {
          i++;
        }
        const digitsStart = i;
        while (i < expr.length && /[0-9]/.test(expr[i])) {
          i++;
        }
        if (i === digitsStart) {
          i = expStart;
        }
      }
      tokens.push({ type: 'number', value: expr.slice(start, i) });
      continue;
    }

    // Identifiers
    if (/[A-Za-z_]/.test(ch)) {
      const start = i;
      while (i < expr.length && /[A-Za-z0-9_]/.test(expr[i])) {
        i++;
      }
      tokens.push({ type: 'ident', value: expr.slice(start, i) });
      continue;
    }

    throw new Error(`Ungültiges Zeichen '${ch}' im Ausdruck "${expr}"`);
  }

  tokens.push({ type: 'eof', value: '' });
  return tokens;
}

class Parser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly vars: Record<string, number>,
    private readonly source: string,
  ) {}

  private peek(): Token {
    return this.tokens[this.pos] ?? { type: 'eof', value: '' };
  }

  private consume(): Token {
    const tok = this.peek();
    this.pos++;
    return tok;
  }

  parse(): number {
    const result = this.parseAddSub();
    if (this.peek().type !== 'eof') {
      throw new Error(`Unerwartetes Token '${this.peek().value}' in "${this.source}"`);
    }
    if (!Number.isFinite(result)) {
      throw new Error(`Ausdruck "${this.source}" ergibt keinen endlichen Zahlenwert`);
    }
    return result;
  }

  private parseAddSub(): number {
    let left = this.parseMulDiv();
    while (this.peek().type === 'op' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value;
      const right = this.parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  private parseMulDiv(): number {
    let left = this.parsePower();
    while (this.peek().type === 'op' && (this.peek().value === '*' || this.peek().value === '/')) {
      const op = this.consume().value;
      const right = this.parsePower();
      if (op === '/') {
        if (right === 0) {
          throw new Error(`Division durch Null im Ausdruck "${this.source}"`);
        }
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  private parsePower(): number {
    const base = this.parseUnary();
    if (this.peek().type === 'op' && this.peek().value === '^') {
      this.consume();
      // Right-associative: 2^3^2 = 2^(3^2)
      const exponent = this.parsePower();
      return base ** exponent;
    }
    return base;
  }

  private parseUnary(): number {
    if (this.peek().type === 'op' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value;
      const value = this.parseUnary();
      return op === '-' ? -value : value;
    }
    return this.parsePrimary();
  }

  private parsePrimary(): number {
    const tok = this.peek();

    if (tok.type === 'number') {
      this.consume();
      const num = Number(tok.value);
      if (!Number.isFinite(num)) {
        throw new Error(`Ungültige Zahl '${tok.value}' in "${this.source}"`);
      }
      return num;
    }

    if (tok.type === 'lparen') {
      this.consume();
      const value = this.parseAddSub();
      if (this.peek().type !== 'rparen') {
        throw new Error(`Schließende Klammer fehlt in "${this.source}"`);
      }
      this.consume();
      return value;
    }

    if (tok.type === 'ident') {
      this.consume();
      const name = tok.value;

      if (this.peek().type === 'lparen') {
        const fn = FUNCTIONS[name];
        if (!fn) {
          throw new Error(`Unbekannte Funktion '${name}' in "${this.source}"`);
        }
        this.consume(); // consume '('
        const args: number[] = [];
        if (this.peek().type !== 'rparen') {
          args.push(this.parseAddSub());
          while (this.peek().type === 'comma') {
            this.consume();
            args.push(this.parseAddSub());
          }
        }
        if (this.peek().type !== 'rparen') {
          throw new Error(`Schließende Klammer für '${name}()' fehlt in "${this.source}"`);
        }
        this.consume(); // consume ')'
        if (args.length === 0) {
          throw new Error(`Funktion '${name}()' benötigt mindestens ein Argument`);
        }
        const val = fn(...args);
        if (!Number.isFinite(val)) {
          throw new Error(`Funktion '${name}()' ergab keinen endlichen Wert in "${this.source}"`);
        }
        return val;
      }

      if (Object.prototype.hasOwnProperty.call(this.vars, name)) {
        const v = this.vars[name];
        if (!Number.isFinite(v)) {
          throw new Error(`Variable '${name}' hat keinen endlichen Wert`);
        }
        return v;
      }

      if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) {
        return CONSTANTS[name];
      }

      throw new Error(`Unbekannte Variable '${name}' in "${this.source}"`);
    }

    throw new Error(`Unerwartetes Token '${tok.value || 'Ende'}' in "${this.source}"`);
  }
}

export function evaluateExpression(expr: string, vars: Record<string, number> = {}): number {
  const trimmed = expr.trim();
  if (!trimmed) {
    throw new Error('Leerer mathematischer Ausdruck');
  }
  const tokens = tokenize(trimmed);
  const parser = new Parser(tokens, vars, trimmed);
  return parser.parse();
}

export function evaluateCondition(expr: string, vars: Record<string, number> = {}): boolean {
  const trimmed = expr.trim();
  if (!trimmed) {
    throw new Error('Leere Bedingung');
  }

  const operators = ['<=', '>=', '==', '!=', '<', '>'] as const;
  let foundOp: (typeof operators)[number] | null = null;
  let splitIndex = -1;

  for (const op of operators) {
    const idx = trimmed.indexOf(op);
    if (idx !== -1) {
      foundOp = op;
      splitIndex = idx;
      break;
    }
  }

  if (!foundOp || splitIndex === -1) {
    throw new Error(`Ungültige Bedingung "${trimmed}" (Vergleichsoperator fehlt)`);
  }

  const leftStr = trimmed.slice(0, splitIndex);
  const rightStr = trimmed.slice(splitIndex + foundOp.length);
  const left = evaluateExpression(leftStr, vars);
  const right = evaluateExpression(rightStr, vars);

  switch (foundOp) {
    case '<':
      return left < right;
    case '<=':
      return left <= right;
    case '>':
      return left > right;
    case '>=':
      return left >= right;
    case '==':
      return Math.abs(left - right) < 1e-9;
    case '!=':
      return Math.abs(left - right) >= 1e-9;
  }
}
