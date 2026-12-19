import type { Article } from '../types/content';

export type FormulaSymbolGroup =
  | 'grundlagen'
  | 'bauelemente'
  | 'wechselstrom'
  | 'sicherheit'
  | 'einheiten';

export interface FormulaSymbolItem {
  id: string;
  symbol: string;
  latex: string;
  name: string;
  unit?: string;
  group: FormulaSymbolGroup;
  explanation: string;
  example?: string;
  articleId?: string;
}

export const FORMULA_GROUP_LABELS: Record<FormulaSymbolGroup, string> = {
  grundlagen: 'Grundlagen',
  bauelemente: 'Bauelemente',
  wechselstrom: 'Wechsel-/Drehstrom',
  sicherheit: 'Sicherheit & Messung',
  einheiten: 'Einheiten & Vorsätze',
};

export const FORMULA_SYMBOLS: FormulaSymbolItem[] = [
  // Grundlagen
  {
    id: 'U',
    symbol: 'U',
    latex: 'U',
    name: 'Elektrische Spannung',
    unit: 'Volt (V)',
    group: 'grundlagen',
    explanation:
      'Die Potentialdifferenz (der „elektrische Druck“), die den Strom durch einen Stromkreis antreibt.',
    example: 'Steckdose: U = 230 V AC, Kfz-Batterie: U = 12 V DC',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'I',
    symbol: 'I',
    latex: 'I',
    name: 'Elektrische Stromstärke',
    unit: 'Ampere (A)',
    group: 'grundlagen',
    explanation:
      'Gibt an, wie viele Ladungsträger pro Sekunde durch einen Leiterquerschnitt fließen (I = Q / t).',
    example: 'Typische LED: 20 mA = 0,02 A; Wasserkocher: ca. 9 A',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'R',
    symbol: 'R',
    latex: 'R',
    name: 'Elektrischer Widerstand',
    unit: 'Ohm (Ω)',
    group: 'grundlagen',
    explanation:
      'Bremst den elektrischen Stromfluss ab und wandelt dabei elektrische Energie meist in Wärme um (R = U / I).',
    example: 'Heizstab an 230 V mit 10 A → R = 23 Ω',
    articleId: 'ohmsches-gesetz',
  },
  {
    id: 'G',
    symbol: 'G',
    latex: 'G',
    name: 'Elektrischer Leitwert',
    unit: 'Siemens (S)',
    group: 'grundlagen',
    explanation:
      'Kehrwert des Widerstands (G = 1 / R). Je kleiner der Widerstand, desto größer der Leitwert.',
    example: 'Bei R = 10 Ω gilt G = 0,1 S',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'Q_charge',
    symbol: 'Q',
    latex: 'Q',
    name: 'Elektrische Ladung / Blindleistung',
    unit: 'Coulomb (C) bzw. var',
    group: 'grundlagen',
    explanation:
      'Im Gleichstromkreis die Ladungsmenge (Q = I · t in C). Im Wechselstromkreis steht Q für die Blindleistung (in var).',
    example: '1 A für 1 s transportiert 1 C; Spulen verursachen Blindleistung Q',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'P',
    symbol: 'P',
    latex: 'P',
    name: 'Elektrische Leistung (Wirkleistung)',
    unit: 'Watt (W)',
    group: 'grundlagen',
    explanation:
      'Umgesetzte bzw. nutzbare Energie pro Sekunde. Gleichstrom: P = U · I; Wechselstrom: P = U · I · cos φ.',
    example: 'Heizlüfter mit 230 V und 8 A → P = 1 840 W (1,84 kW)',
    articleId: 'leistung-arbeit-wirkungsgrad',
  },
  {
    id: 'P_V',
    symbol: 'P_V',
    latex: 'P_{\\text{V}}',
    name: 'Verlustleistung',
    unit: 'Watt (W)',
    group: 'grundlagen',
    explanation:
      'Der Anteil der zugeführten Leistung, der ungenutzt (meist als Wärme) verloren geht: P_V = P_zu − P_ab = I² · R.',
    example: 'Motor mit P_zu = 5 kW und P_ab = 4 kW hat P_V = 1 kW',
    articleId: 'leistung-arbeit-wirkungsgrad',
  },
  {
    id: 'W',
    symbol: 'W',
    latex: 'W',
    name: 'Elektrische Arbeit (Energie)',
    unit: 'Joule (J) / kWh',
    group: 'grundlagen',
    explanation:
      'Produkt aus Leistung und Zeit (W = P · t). Der Stromzähler misst in Kilowattstunden (1 kWh = 3,6 MJ).',
    example: '2 kW × 3 h = 6 kWh',
    articleId: 'leistung-arbeit-wirkungsgrad',
  },
  {
    id: 'eta',
    symbol: 'η',
    latex: '\\eta',
    name: 'Wirkungsgrad (Eta)',
    unit: '% oder ohne Einheit',
    group: 'grundlagen',
    explanation:
      'Verhältnis von nutzbar abgegebener Leistung P_ab zu zugeführter Leistung P_zu. Immer kleiner als 1 (100 %).',
    example: 'η = 4 kW / 5 kW = 0,8 = 80 %',
    articleId: 'leistung-arbeit-wirkungsgrad',
  },

  // Bauelemente
  {
    id: 'C',
    symbol: 'C',
    latex: 'C',
    name: 'Kapazität (Kondensator)',
    unit: 'Farad (F, meist µF/nF)',
    group: 'bauelemente',
    explanation:
      'Speichervermögen eines Kondensators für elektrische Ladung im elektrischen Feld (C = Q / U).',
    example: 'Glättungselko: 100 µF; Entstörkondensator: 100 nF',
    articleId: 'kondensator-e-feld',
  },
  {
    id: 'L',
    symbol: 'L',
    latex: 'L',
    name: 'Induktivität (Spule)',
    unit: 'Henry (H, meist mH)',
    group: 'bauelemente',
    explanation:
      'Maß dafür, wie stark eine Spule auf Stromänderungen mit einer magnetischen Gegenspannung reagiert.',
    example: 'Drosselspule: L = 100 mH = 0,1 H',
    articleId: 'spule-magnetfeld-trafo',
  },
  {
    id: 'tau',
    symbol: 'τ',
    latex: '\\tau',
    name: 'Zeitkonstante (Tau)',
    unit: 'Sekunde (s / ms)',
    group: 'bauelemente',
    explanation:
      'Beim Laden/Entladen im RC-Glied gilt τ = R · C. Nach 1·τ sind ca. 63 % erreicht, nach 5·τ gilt der Kondensator als voll.',
    example: 'R = 10 kΩ, C = 100 µF → τ = 1 000 ms = 1 s',
    articleId: 'kondensator-e-feld',
  },
  {
    id: 'R_V',
    symbol: 'R_V',
    latex: 'R_{\\text{V}}',
    name: 'Vorwiderstand',
    unit: 'Ohm (Ω)',
    group: 'bauelemente',
    explanation:
      'Ein in Reihe geschalteter Widerstand, der den Strom begrenzt und überschüssige Spannung aufnimmt (z. B. bei LEDs).',
    example: 'R_V = (U_ges − U_LED) / I_LED',
    articleId: 'halbleiter-grundlagen',
  },
  {
    id: 'N',
    symbol: 'N',
    latex: 'N',
    name: 'Windungszahl (Trafo / Spule)',
    unit: 'ohne Einheit',
    group: 'bauelemente',
    explanation:
      'Anzahl der Drahtwindungen einer Wicklung. Beim Transformator bestimmt N₁ / N₂ das Spannungsverhältnis.',
    example: 'N₁ = 1 000, N₂ = 100 → Spannung 10 : 1 heruntertransformiert',
    articleId: 'spule-magnetfeld-trafo',
  },
  {
    id: 'ue',
    symbol: 'ü',
    latex: '\\ddot{u}',
    name: 'Übersetzungsverhältnis',
    unit: 'ohne Einheit',
    group: 'bauelemente',
    explanation:
      'Verhältnis von Primär- zu Sekundärgröße beim idealen Transformator: ü = U₁/U₂ = N₁/N₂ = I₂/I₁.',
    example: '230 V auf 23 V → ü = 10',
    articleId: 'spule-magnetfeld-trafo',
  },

  // Wechsel- & Drehstrom
  {
    id: 'f',
    symbol: 'f',
    latex: 'f',
    name: 'Frequenz',
    unit: 'Hertz (Hz)',
    group: 'wechselstrom',
    explanation:
      'Anzahl der vollständigen Schwingungen pro Sekunde (f = 1 / T). Im europäischen Stromnetz sind es 50 Hz.',
    example: 'f = 50 Hz ⇒ 50 volle Sinusschwingungen je Sekunde',
    articleId: 'wechselgroessen-sinus',
  },
  {
    id: 'T',
    symbol: 'T',
    latex: 'T',
    name: 'Periodendauer',
    unit: 'Sekunde (s / ms)',
    group: 'wechselstrom',
    explanation:
      'Dauer genau einer vollständigen Schwingung einer Wechselgröße (T = 1 / f).',
    example: 'Bei 50 Hz dauert eine Periode T = 20 ms',
    articleId: 'wechselgroessen-sinus',
  },
  {
    id: 'omega',
    symbol: 'ω',
    latex: '\\omega',
    name: 'Kreisfrequenz (Omega klein)',
    unit: '1/s (rad/s)',
    group: 'wechselstrom',
    explanation:
      'Abkürzung für 2 · π · f in der Wechselstromrechnung (z. B. X_L = ω · L).',
    example: 'Bei 50 Hz gilt ω ≈ 314 s⁻¹',
    articleId: 'wechselgroessen-sinus',
  },
  {
    id: 'U_hat',
    symbol: 'Û',
    latex: '\\hat{U}',
    name: 'Scheitelwert (Spitzenwert)',
    unit: 'Volt (V)',
    group: 'wechselstrom',
    explanation:
      'Der höchste Augenblickswert einer Sinusspannung. Beim Sinus gilt Û = Effektivwert · √2.',
    example: '230 V Effektivwert → Û ≈ 325 V Spitze!',
    articleId: 'wechselgroessen-sinus',
  },
  {
    id: 'X_L',
    symbol: 'X_L',
    latex: 'X_{\\text{L}}',
    name: 'Induktiver Blindwiderstand',
    unit: 'Ohm (Ω)',
    group: 'wechselstrom',
    explanation:
      'Wechselstromwiderstand einer Spule (X_L = 2 · π · f · L). Steigt linear mit der Frequenz.',
    example: 'Spule L = 0,1 H bei 50 Hz → X_L ≈ 31,4 Ω',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'X_C',
    symbol: 'X_C',
    latex: 'X_{\\text{C}}',
    name: 'Kapazitiver Blindwiderstand',
    unit: 'Ohm (Ω)',
    group: 'wechselstrom',
    explanation:
      'Wechselstromwiderstand eines Kondensators (X_C = 1 / (2 · π · f · C)). Sinkt bei höherer Frequenz.',
    example: 'Bei Gleichspannung (f = 0 Hz) wird X_C unendlich groß (Sperrwirkung).',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'Z',
    symbol: 'Z',
    latex: 'Z',
    name: 'Impedanz (Scheinwiderstand)',
    unit: 'Ohm (Ω)',
    group: 'wechselstrom',
    explanation:
      'Gesamtwiderstand im Wechselstromkreis aus ohmschem Widerstand R und Blindwiderstand X (Z = √(R² + X²)).',
    example: 'R = 3 Ω und X_L = 4 Ω in Reihe → Z = 5 Ω',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'phi',
    symbol: 'φ',
    latex: '\\varphi',
    name: 'Phasenverschiebungswinkel (Phi)',
    unit: 'Grad (°)',
    group: 'wechselstrom',
    explanation:
      'Winkel zwischen Strom- und Spannungskurve im Wechselstromkreis. Bei rein ohmschen Lasten ist φ = 0°.',
    example: 'Ideale Spule: Strom eilt Spannung um 90° nach',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'cosphi',
    symbol: 'cos φ',
    latex: '\\cos\\varphi',
    name: 'Leistungsfaktor',
    unit: '0 bis 1 (ohne Einheit)',
    group: 'wechselstrom',
    explanation:
      'Gibt an, welcher Anteil der Scheinleistung S als nutzbare Wirkleistung P wirkt: cos φ = P / S.',
    example: 'Heizstab: cos φ = 1; Elektromotor: typ. 0,8 bis 0,9',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'S',
    symbol: 'S',
    latex: 'S',
    name: 'Scheinleistung',
    unit: 'Voltampere (VA)',
    group: 'wechselstrom',
    explanation:
      'Vektorielle Summe aus Wirkleistung P und Blindleistung Q (S = U · I = √(P² + Q²)). Wichtig für Trafos und Leitungen.',
    example: 'Trafos und Generatoren werden meist in kVA angegeben.',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'Q_reactive',
    symbol: 'Q (var)',
    latex: 'Q',
    name: 'Blindleistung',
    unit: 'var (Voltampere reaktiv)',
    group: 'wechselstrom',
    explanation:
      'Pendelleistung zwischen Quelle und Spulen/Kondensatoren. Sie verrichtet keine Nutzarbeit, belastet aber die Leitungen.',
    example: 'Q = U · I · sin φ (Kompensation durch Kondensatoren)',
    articleId: 'blindwiderstaende-leistung',
  },
  {
    id: 'sqrt3',
    symbol: '√3',
    latex: '\\sqrt{3}',
    name: 'Verkettungsfaktor',
    unit: '≈ 1,732',
    group: 'wechselstrom',
    explanation:
      'Faktor des Drehstromnetzes (120° Phasenverschiebung). Verbindet Außenleiter- und Stranggrößen.',
    example: '230 V · √3 ≈ 400 V; P = √3 · U · I · cos φ',
    articleId: 'drehstrom-stern-dreieck',
  },
  {
    id: 'U_L',
    symbol: 'U_L',
    latex: 'U_{\\text{L}}',
    name: 'Außenleiterspannung',
    unit: 'Volt (V)',
    group: 'wechselstrom',
    explanation:
      'Spannung zwischen zwei Außenleitern (z. B. L1 gegen L2) im Drehstromnetz.',
    example: 'In Europa: U_L = 400 V',
    articleId: 'drehstrom-stern-dreieck',
  },

  // Sicherheit & Messtechnik
  {
    id: 'I_dN',
    symbol: 'I_ΔN',
    latex: 'I_{\\Delta N}',
    name: 'Bemessungsdifferenzstrom (RCD)',
    unit: 'Milliampere (mA)',
    group: 'sicherheit',
    explanation:
      'Der Fehlerstromwert, bei dem ein FI-/RCD-Schalter spätestens sicher auslösen muss.',
    example: 'Personenschutz: ≤ 30 mA; Brandschutz: ≤ 300 mA',
    articleId: 'schutzklassen-ls-rcd',
  },
  {
    id: 'Z_S',
    symbol: 'Z_S',
    latex: 'Z_{\\text{S}}',
    name: 'Schleifenimpedanz',
    unit: 'Ohm (Ω)',
    group: 'sicherheit',
    explanation:
      'Gesamtwiderstand der Fehlerschleife (Trafo → L → Fehlerstelle → PE → Trafo). Bestimmt den möglichen Kurzschlussstrom.',
    example: 'Je kleiner Z_S, desto höher I_K und desto sicherer löst der LS aus.',
    articleId: 'erstpruefung-vde-0100-600',
  },
  {
    id: 'R_iso',
    symbol: 'R_iso',
    latex: 'R_{\\text{iso}}',
    name: 'Isolationswiderstand',
    unit: 'Megaohm (MΩ)',
    group: 'sicherheit',
    explanation:
      'Widerstand der Isolation zwischen Leitern bzw. gegen PE. Wird spannungsfrei mit Gleichspannung (500 V DC) gemessen.',
    example: 'Grenzwert 230/400 V: mindestens ≥ 1,0 MΩ',
    articleId: 'erstpruefung-vde-0100-600',
  },
  {
    id: 'R_PE',
    symbol: 'R_PE',
    latex: 'R_{\\text{PE}}',
    name: 'Schutzleiterwiderstand',
    unit: 'Ohm (Ω)',
    group: 'sicherheit',
    explanation:
      'Niederohmige Durchgängigkeit des Schutzleiters PE, gemessen mit mindestens 200 mA Prüfstrom.',
    example: 'Typisch deutlich unter 1 Ω bei kurzen Leitungen',
    articleId: 'erstpruefung-vde-0100-600',
  },
  {
    id: 'I_K',
    symbol: 'I_K',
    latex: 'I_{\\text{K}}',
    name: 'Kurzschlussstrom',
    unit: 'Ampere (A)',
    group: 'sicherheit',
    explanation:
      'Strom im Fehler-/Kurzschlussfall (I_K = U₀ / Z_S). Muss groß genug sein, um die Sicherung rechtzeitig auszulösen.',
    example: 'B16-LS benötigt magnetisch min. 80 A (mit Sicherheitsfaktor ~120 A)',
    articleId: 'erstpruefung-vde-0100-600',
  },
  {
    id: 'dU',
    symbol: 'ΔU',
    latex: '\\Delta U',
    name: 'Spannungsfall (Delta U)',
    unit: 'Volt (V)',
    group: 'sicherheit',
    explanation:
      'Das kleine „Δ“ (Delta) bedeutet „Differenz / Abfall“. ΔU ist die Spannung, die entlang einer Leitung verloren geht.',
    example: 'Ab Zähler max. 3 % → bei 230 V höchstens ΔU = 6,9 V',
    articleId: 'spannungsfall-querschnitt',
  },
  {
    id: 'gamma',
    symbol: 'γ',
    latex: '\\gamma',
    name: 'Elektrische Leitfähigkeit (Gamma)',
    unit: 'm/(Ω·mm²)',
    group: 'sicherheit',
    explanation:
      'Materialkonstante, die angibt, wie gut ein Metall Strom leitet (Kehrwert von ρ).',
    example: 'Kupfer: γ = 56 m/(Ω·mm²); Aluminium: γ = 35 m/(Ω·mm²)',
    articleId: 'spannungsfall-querschnitt',
  },
  {
    id: 'rho',
    symbol: 'ρ',
    latex: '\\rho',
    name: 'Spezifischer Widerstand (Rho)',
    unit: 'Ω·mm²/m',
    group: 'sicherheit',
    explanation:
      'Kehrwert der Leitfähigkeit γ (ρ = 1 / γ). Gibt den Widerstand eines 1 m langen Drahts mit 1 mm² Querschnitt an.',
    example: 'Kupfer: ρ ≈ 0,0178 Ω·mm²/m',
    articleId: 'spannungsfall-querschnitt',
  },
  {
    id: 'A_area',
    symbol: 'A',
    latex: 'A',
    name: 'Leiterquerschnitt (Fläche)',
    unit: 'mm²',
    group: 'sicherheit',
    explanation:
      'Querschnittsfläche des leitenden Kupfer- oder Aluminiumkerns einer Ader.',
    example: 'Standard-Licht/Steckdose: 1,5 mm² oder 2,5 mm²; PEN: min. 10 mm² Cu',
    articleId: 'spannungsfall-querschnitt',
  },
  {
    id: 'l_len',
    symbol: 'l',
    latex: 'l',
    name: 'Einfache Leitungslänge',
    unit: 'Meter (m)',
    group: 'sicherheit',
    explanation:
      'Einfacher Weg von der Quelle/Verteilung bis zum Verbraucher. Einphasig rechnet man für Hin- & Rückleiter 2 · l.',
    example: 'Steckdose ist 25 m entfernt → l = 25 m, Stromweg = 50 m',
    articleId: 'spannungsfall-querschnitt',
  },

  // Einheiten & Vorsätze
  {
    id: 'ohm',
    symbol: 'Ω',
    latex: '\\Omega',
    name: 'Ohm (großes Omega)',
    unit: 'Einheit des Widerstands',
    group: 'einheiten',
    explanation:
      'SI-Einheit für Widerstand R, Blindwiderstände X_L / X_C und Impedanz Z. 1 Ω = 1 V / 1 A.',
    example: '1 kΩ = 1 000 Ω; 1 MΩ = 1 000 000 Ω',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'micro',
    symbol: 'µ',
    latex: '\\mu',
    name: 'Mikro (Vorsatz)',
    unit: '10⁻⁶ (Millionstel)',
    group: 'einheiten',
    explanation:
      'Einheitenvorsatz für 0,000 001 (ein Millionstel). Sehr häufig bei Kondensatoren (µF) und kleinen Strömen (µA).',
    example: '100 µF = 0,000 1 F',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'milli',
    symbol: 'm',
    latex: '\\text{m}',
    name: 'Milli (Vorsatz)',
    unit: '10⁻³ (Tausendstel)',
    group: 'einheiten',
    explanation:
      'Einheitenvorsatz für 0,001 (durch 1 000 teilen). Häufig bei mA, ms, mH und mV.',
    example: '30 mA = 0,03 A; 20 ms = 0,02 s',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'kilo',
    symbol: 'k',
    latex: '\\text{k}',
    name: 'Kilo (Vorsatz)',
    unit: '10³ (Tausendfach)',
    group: 'einheiten',
    explanation:
      'Einheitenvorsatz für × 1 000. Häufig bei kΩ, kW, kWh und kV.',
    example: '4,7 kΩ = 4 700 Ω; 2,3 kW = 2 300 W',
    articleId: 'strom-spannung-widerstand',
  },
  {
    id: 'mega',
    symbol: 'M',
    latex: '\\text{M}',
    name: 'Mega (Vorsatz)',
    unit: '10⁶ (Millionenfach)',
    group: 'einheiten',
    explanation:
      'Einheitenvorsatz für × 1 000 000. Wichtig beim Isolationswiderstand (MΩ) und bei Frequenzen (MHz).',
    example: '1,0 MΩ = 1 000 000 Ω',
    articleId: 'strom-spannung-widerstand',
  },

  // Erweiterte Formelzeichen (Motoren, Installation, Licht, Elektronik)
  {
    id: 'n_s',
    symbol: 'n_s',
    latex: 'n_{\\text{s}}',
    name: 'Synchrondrehzahl (Drehfeld)',
    unit: 'min⁻¹ (U/min)',
    group: 'wechselstrom',
    explanation:
      'Drehzahl des magnetischen Drehfelds im Stator eines Drehstrommotors (n_s = 60 · f / p).',
    example: '4-poliger Motor (p = 2) bei 50 Hz → n_s = 1 500 min⁻¹',
    articleId: 'drehstrom-asynchronmotor',
  },
  {
    id: 'n_speed',
    symbol: 'n',
    latex: 'n',
    name: 'Nenndrehzahl',
    unit: 'min⁻¹ (U/min)',
    group: 'wechselstrom',
    explanation:
      'Tatsächliche Drehzahl der Motorwelle unter Nennlast. Beim Asynchronmotor stets etwas kleiner als n_s.',
    example: 'n_s = 1 500 min⁻¹, n = 1 440 min⁻¹',
    articleId: 'drehstrom-asynchronmotor',
  },
  {
    id: 'p_poles',
    symbol: 'p',
    latex: 'p',
    name: 'Polpaarzahl',
    unit: 'ohne Einheit',
    group: 'wechselstrom',
    explanation:
      'Anzahl der magnetischen Polpaare (Nord + Süd) je Wicklung im Stator. Polzahl = 2 · p.',
    example: '2-polig: p = 1 (3 000 min⁻¹); 4-polig: p = 2 (1 500 min⁻¹)',
    articleId: 'drehstrom-asynchronmotor',
  },
  {
    id: 's_slip',
    symbol: 's',
    latex: 's',
    name: 'Schlupf',
    unit: '% oder ohne Einheit',
    group: 'wechselstrom',
    explanation:
      'Drehzahldifferenz zwischen Drehfeld und Läufer bezogen auf n_s: s = (n_s − n) / n_s.',
    example: 'Typisch bei Drehstrom-Asynchronmotoren: 2 % bis 5 %',
    articleId: 'drehstrom-asynchronmotor',
  },
  {
    id: 'M_torque',
    symbol: 'M',
    latex: 'M',
    name: 'Drehmoment',
    unit: 'Newtonmeter (N·m)',
    group: 'wechselstrom',
    explanation:
      'Drehkraft an der Motorwelle. Faustformel: M = P_kW · 9 550 / n.',
    example: '3 kW bei 1 450 min⁻¹ → M ≈ 19,8 N·m',
    articleId: 'drehstrom-asynchronmotor',
  },
  {
    id: 'I_Z',
    symbol: 'I_Z',
    latex: 'I_{\\text{Z}}',
    name: 'Zulässige Strombelastbarkeit',
    unit: 'Ampere (A)',
    group: 'sicherheit',
    explanation:
      'Maximaler Dauerstrom, den eine Leitung unter den realen Verlegebedingungen (Temperatur, Häufung) tragen darf.',
    example: 'Schutzbedingung: I_B ≤ I_N ≤ I_Z',
    articleId: 'verlegearten-strombelastbarkeit',
  },
  {
    id: 'I_B_cur',
    symbol: 'I_B',
    latex: 'I_{\\text{B}}',
    name: 'Betriebsstrom / Basisstrom',
    unit: 'A bzw. mA',
    group: 'sicherheit',
    explanation:
      'In der Installation der tatsächliche Strom der angeschlossenen Verbraucher; bei Transistoren der kleine Steuerstrom an der Basis.',
    example: 'Leitungsauslegung: I_B ≤ I_N ≤ I_Z',
    articleId: 'verlegearten-strombelastbarkeit',
  },
  {
    id: 'Phi_light',
    symbol: 'Φ',
    latex: '\\Phi',
    name: 'Lichtstrom (großes Phi)',
    unit: 'Lumen (lm)',
    group: 'einheiten',
    explanation:
      'Gesamte sichtbare Lichtmenge, die eine Lichtquelle in alle Richtungen abgibt.',
    example: 'Moderne LED-Lampe (10 W) liefert ca. 800–1 000 lm',
    articleId: 'lichttechnik-beleuchtung',
  },
  {
    id: 'E_lux',
    symbol: 'E',
    latex: 'E',
    name: 'Beleuchtungsstärke',
    unit: 'Lux (lx = lm/m²)',
    group: 'einheiten',
    explanation:
      'Lichtstrom, der pro Quadratmeter auf eine Fläche trifft (E = Φ / A).',
    example: 'Büroarbeitsplatz: 500 lx; Flur: 100 lx; Werkstatt: 500–750 lx',
    articleId: 'lichttechnik-beleuchtung',
  },
  {
    id: 'eta_light',
    symbol: 'η_L',
    latex: '\\eta_{\\text{L}}',
    name: 'Lichtausbeute',
    unit: 'lm/W',
    group: 'einheiten',
    explanation:
      'Effizienz einer Lampe: abgegebener Lichtstrom pro aufgenommener elektrischer Leistung.',
    example: 'Glühlampe ≈ 12 lm/W; LED ≈ 100–150 lm/W',
    articleId: 'lichttechnik-beleuchtung',
  },
  {
    id: 'U_Z',
    symbol: 'U_Z',
    latex: 'U_{\\text{Z}}',
    name: 'Zenerspannung',
    unit: 'Volt (V)',
    group: 'bauelemente',
    explanation:
      'Spannung, bei der eine Z-Diode in Sperrrichtung kontrolliert durchbricht und die Spannung stabil hält.',
    example: 'Typische Werte: 3,3 V, 5,1 V, 12 V',
    articleId: 'zdiode-optokoppler-opv',
  },
  {
    id: 'Q_ah',
    symbol: 'Q (Ah)',
    latex: 'Q_{\\text{Ah}}',
    name: 'Akkukapazität',
    unit: 'Amperestunde (Ah)',
    group: 'bauelemente',
    explanation:
      'Entnehmbare Ladungsmenge eines Akkus (z. B. 5 Ah = 1 h lang 5 A). Energiegehalt: E = U · Q_Ah (in Wh).',
    example: '18 V · 5 Ah = 90 Wh',
    articleId: 'akkus-batterien',
  },
  {
    id: 'R_B',
    symbol: 'R_B',
    latex: 'R_{\\text{B}}',
    name: 'Basisvorwiderstand',
    unit: 'Ohm (Ω / kΩ)',
    group: 'bauelemente',
    explanation:
      'Begrenzt den Basisstrom I_B eines Bipolartransistors auf einen sicheren Wert (R_B = (U_st − 0,7 V) / I_B).',
    example: 'Bei 5 V Steuerung und I_B = 4,3 mA → R_B = 1 kΩ',
    articleId: 'transistor-mosfet-praxis',
  },
];

export type CircuitSymbolId =
  | 'resistor'
  | 'potentiometer'
  | 'capacitor'
  | 'inductor'
  | 'diode'
  | 'led'
  | 'lamp'
  | 'switch-no'
  | 'switch-nc'
  | 'switch-toggle'
  | 'switch-changeover'
  | 'fuse'
  | 'mcb'
  | 'rcd'
  | 'contactor-coil'
  | 'transformer'
  | 'motor'
  | 'ground-pe'
  | 'zener-diode'
  | 'transistor-npn'
  | 'mosfet'
  | 'opamp'
  | 'pushbutton-no'
  | 'surge-protector';

export type CircuitSymbolGroup = 'passiv' | 'halbleiter' | 'schalter' | 'schutz' | 'antrieb';

export const CIRCUIT_GROUP_LABELS: Record<CircuitSymbolGroup, string> = {
  passiv: 'Passiv',
  halbleiter: 'Halbleiter & Licht',
  schalter: 'Schalter & Kontakte',
  schutz: 'Schutzorgane',
  antrieb: 'Antrieb, Trafo & PE',
};

export interface CircuitSymbolItem {
  id: CircuitSymbolId;
  name: string;
  shortName: string;
  codeLetter: string;
  group: CircuitSymbolGroup;
  terminals?: string;
  explanation: string;
  examTip?: string;
  articleId?: string;
}

export const CIRCUIT_SYMBOLS: CircuitSymbolItem[] = [
  {
    id: 'resistor',
    name: 'Ohmscher Widerstand',
    shortName: 'Widerstand',
    codeLetter: 'R',
    group: 'passiv',
    explanation:
      'Begrenzt den Strom oder erzeugt eine gewünschte Teilspannung (z. B. Spannungsteiler oder Vorwiderstand).',
    examTip: 'Rechteck nach DIN EN 60617 (nicht Zickzack wie in US-Plänen).',
    articleId: 'widerstaende-farbcode',
  },
  {
    id: 'potentiometer',
    name: 'Potenziometer (einstellbarer Widerstand)',
    shortName: 'Potenziometer',
    codeLetter: 'R',
    group: 'passiv',
    terminals: '1 – 2 (Schleifer) – 3',
    explanation:
      'Widerstand mit beweglichem Abgriff (Pfeil). Dient z. B. als Lautstärkeregler oder einstellbarer Spannungsteiler.',
    articleId: 'widerstaende-farbcode',
  },
  {
    id: 'capacitor',
    name: 'Kondensator (ungepolt)',
    shortName: 'Kondensator',
    codeLetter: 'C',
    group: 'passiv',
    explanation:
      'Speichert Energie im elektrischen Feld. Sperrt Gleichstrom und lässt Wechselstrom frequenzabhängig durch.',
    examTip: 'Parallelschaltung vergrößert C_ges (umgekehrt zu Widerständen!).',
    articleId: 'kondensator-e-feld',
  },
  {
    id: 'inductor',
    name: 'Spule / Induktivität',
    shortName: 'Spule',
    codeLetter: 'L',
    group: 'passiv',
    explanation:
      'Speichert Energie im Magnetfeld und wirkt schnellen Stromänderungen entgegen (Selbstinduktion).',
    examTip: 'Ein Strich über den Bögen kennzeichnet eine Spule mit Eisenkern.',
    articleId: 'spule-magnetfeld-trafo',
  },
  {
    id: 'diode',
    name: 'Diode (Gleichrichterdiode)',
    shortName: 'Diode',
    codeLetter: 'V',
    group: 'halbleiter',
    terminals: 'Anode (A) → Kathode (K)',
    explanation:
      'Lässt Strom nur in Pfeilrichtung (Durchlassrichtung) passieren. Silizium-Diode: Durchlassspannung ca. 0,7 V.',
    examTip: 'Der Balken auf der Spitze ist die Kathode (Minus-Markierung am Gehäuse).',
    articleId: 'halbleiter-grundlagen',
  },
  {
    id: 'led',
    name: 'Leuchtdiode (LED)',
    shortName: 'LED',
    codeLetter: 'V / P',
    group: 'halbleiter',
    terminals: 'Anode (+) → Kathode (−)',
    explanation:
      'Diode, die bei Stromfluss Licht aussendet (zwei Pfeile nach außen). Benötigt immer einen Vorwiderstand oder Konstantstrom.',
    examTip: 'Rote LED ≈ 1,8–2,0 V; weiße/blaue LED ≈ 3,0–3,3 V.',
    articleId: 'halbleiter-grundlagen',
  },
  {
    id: 'lamp',
    name: 'Leuchte / Meldeleuchte',
    shortName: 'Leuchte',
    codeLetter: 'P / E',
    group: 'halbleiter',
    terminals: 'X1 – X2',
    explanation:
      'Kreis mit Kreuz: allgemeines Symbol für Lampen, Signalleuchten und Beleuchtungsauslässe.',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'switch-no',
    name: 'Schließer-Kontakt (NO)',
    shortName: 'Schließer',
    codeLetter: 'S / K',
    group: 'schalter',
    terminals: '13 – 14 (Endziffer 3–4)',
    explanation:
      'Im Ruhezustand OFFEN; schließt erst beim Betätigen oder Anziehen des Schützes. Typisch für EIN-Taster und Selbsthaltung.',
    examTip: 'Merksatz: 3–4 macht zu (Schließer, Normally Open).',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'switch-nc',
    name: 'Öffner-Kontakt (NC)',
    shortName: 'Öffner',
    codeLetter: 'S / K',
    group: 'schalter',
    terminals: '11 – 12 / 21 – 22 (1–2)',
    explanation:
      'Im Ruhezustand GESCHLOSSEN; öffnet beim Betätigen. Pflicht für AUS-Taster und NOT-HALT wegen Drahtbruchsicherheit.',
    examTip: 'Merksatz: 1–2 macht auf (Öffner, Normally Closed).',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'switch-toggle',
    name: 'Ausschalter (Installation)',
    shortName: 'Ausschalter',
    codeLetter: 'S',
    group: 'schalter',
    explanation:
      'Einpoliger Installationsschalter für eine einzelne Schaltstelle. Schaltet immer den Außenleiter (L), nie N.',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'switch-changeover',
    name: 'Wechselschalter (Installation)',
    shortName: 'Wechselschalter',
    codeLetter: 'S',
    group: 'schalter',
    terminals: 'L + 2 Korrespondierende',
    explanation:
      'Ermöglicht das Schalten einer Leuchte von zwei verschiedenen Stellen (z. B. Anfang & Ende eines Flurs).',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'fuse',
    name: 'Schmelzsicherung',
    shortName: 'Sicherung',
    codeLetter: 'F',
    group: 'schutz',
    explanation:
      'Der Leiter verläuft durchgehend durch das Rechteck. Schützt Leitungen vor Überlast und Kurzschluss durch Schmelzen.',
    examTip: 'Unterscheidungsmerkmal zum Widerstand: durchgezogene Linie im Rechteck!',
    articleId: 'schutzklassen-ls-rcd',
  },
  {
    id: 'mcb',
    name: 'Leitungsschutzschalter (LS)',
    shortName: 'LS-Schalter',
    codeLetter: 'F',
    group: 'schutz',
    explanation:
      'Kombiniert thermischen Überlastauslöser (Bimetall) und magnetischen Kurzschlussauslöser. Schützt die Leitung.',
    examTip: 'Charakteristik B: 3–5 × I_N; Charakteristik C: 5–10 × I_N.',
    articleId: 'schutzklassen-ls-rcd',
  },
  {
    id: 'rcd',
    name: 'Fehlerstromschutzschalter (RCD / FI)',
    shortName: 'RCD (FI)',
    codeLetter: 'F',
    group: 'schutz',
    terminals: 'L/N rein & raus',
    explanation:
      'Ovaler Summenstromwandler um alle aktiven Leiter. Löst bei Fehlerströmen ab I_ΔN aus und schützt Menschen (≤ 30 mA).',
    examTip: 'Schützt NICHT gegen Überlast oder Kurzschluss (außer FI/LS = RCBO).',
    articleId: 'schutzklassen-ls-rcd',
  },
  {
    id: 'contactor-coil',
    name: 'Schütz- / Relaisspule',
    shortName: 'Schützspule',
    codeLetter: 'K',
    group: 'antrieb',
    terminals: 'A1 – A2',
    explanation:
      'Elektromagnetischer Antrieb eines Schützes oder Relais. Sobald Spannung an A1–A2 liegt, ziehen die Kontakte an.',
    articleId: 'schaltzeichen-grundschaltungen',
  },
  {
    id: 'transformer',
    name: 'Transformator (Trafo)',
    shortName: 'Trafo',
    codeLetter: 'T',
    group: 'antrieb',
    explanation:
      'Zwei magnetisch gekoppelte Wicklungen (Primär & Sekundär). Ändert Wechselspannungen und trennt Stromkreise galvanisch.',
    examTip: 'Funktioniert ausschließlich mit Wechselspannung!',
    articleId: 'spule-magnetfeld-trafo',
  },
  {
    id: 'motor',
    name: 'Drehstrommotor (3~)',
    shortName: 'Motor (3~)',
    codeLetter: 'M',
    group: 'antrieb',
    terminals: 'U1 V1 W1 / U2 V2 W2',
    explanation:
      'Kreis mit „M 3~“ steht für einen dreiphasigen Elektromotor. Verschaltung in Stern (Y) oder Dreieck (Δ) je nach Typenschild.',
    examTip: '230/400 V am 400-V-Netz immer in STERN (Y) schalten!',
    articleId: 'drehstrom-stern-dreieck',
  },
  {
    id: 'ground-pe',
    name: 'Schutzleiter / Erde (PE)',
    shortName: 'PE / Erde',
    codeLetter: 'PE',
    group: 'antrieb',
    explanation:
      'Verbindung leitfähiger Gehäuseteile mit Erdpotential (grün-gelb). Sorgt im Fehlerfall für schnelle Abschaltung.',
    examTip: 'Grün-Gelb darf ausschließlich für PE bzw. PEN verwendet werden!',
    articleId: 'netzformen-aderfarben',
  },
  {
    id: 'zener-diode',
    name: 'Z-Diode (Zenerdiode)',
    shortName: 'Z-Diode',
    codeLetter: 'V',
    group: 'halbleiter',
    terminals: 'Betrieb in Sperrrichtung',
    explanation:
      'Spezielle Diode zur Spannungsstabilisierung oder Überspannungsbegrenzung. Erkennbar am abgewinkelten Kathodenbalken.',
    examTip: 'Immer mit Vorwiderstand in Reihe betreiben!',
    articleId: 'zdiode-optokoppler-opv',
  },
  {
    id: 'transistor-npn',
    name: 'Bipolartransistor (NPN)',
    shortName: 'Transistor NPN',
    codeLetter: 'V / Q',
    group: 'halbleiter',
    terminals: 'Basis (B), Kollektor (C), Emitter (E)',
    explanation:
      'Ein kleiner Basisstrom I_B steuert einen großen Strom I_C vom Kollektor zum Emitter (Pfeil zeigt beim NPN „nicht rein“ → nach außen).',
    examTip: 'Merkspruch NPN = „Nicht Pfeil rein“; PNP = „Pfeil rein“.',
    articleId: 'transistor-mosfet-praxis',
  },
  {
    id: 'mosfet',
    name: 'MOSFET (N-Kanal)',
    shortName: 'MOSFET',
    codeLetter: 'V / Q',
    group: 'halbleiter',
    terminals: 'Gate (G), Drain (D), Source (S)',
    explanation:
      'Spannungsgesteuerter Leistungsschalter (fast kein Steuerstrom nötig). Extrem niedriger Einschaltwiderstand R_DS(on).',
    examTip: 'Gate nie offen lassen (Pulldown-Widerstand!) und ESD-Schutz beachten.',
    articleId: 'transistor-mosfet-praxis',
  },
  {
    id: 'opamp',
    name: 'Operationsverstärker (OPV)',
    shortName: 'OPV',
    codeLetter: 'N',
    group: 'halbleiter',
    terminals: '+ (nicht inv.), − (inv.), Out',
    explanation:
      'Differenzverstärker mit extrem hoher Leerlaufverstärkung. Dient als Komparator, Spannungsfolger oder Messverstärker.',
    articleId: 'zdiode-optokoppler-opv',
  },
  {
    id: 'pushbutton-no',
    name: 'Taster (Schließer, tastend)',
    shortName: 'Taster (NO)',
    codeLetter: 'S',
    group: 'schalter',
    terminals: '13 – 14',
    explanation:
      'Schließt nur so lange, wie er gedrückt wird (Federrückstellung). Typisch für EIN-Taster in Schützschaltungen und Stromstoßschaltungen.',
    examTip: 'Erkennbar an der gestrichelten Betätigungslinie mit kleinem Druckknopf-Bügel.',
    articleId: 'schuetzschaltungen-verriegelung',
  },
  {
    id: 'surge-protector',
    name: 'Überspannungsschutzgerät (SPD)',
    shortName: 'SPD (Ü-Schutz)',
    codeLetter: 'F',
    group: 'schutz',
    terminals: 'L/N → PE / PAS',
    explanation:
      'Leitet gefährliche Überspannungen (Blitz / Schalthandlungen) blitzschnell gegen Erde ab. Typ 1 (Blitz), Typ 2 (Verteilung), Typ 3 (Gerät).',
    examTip: 'Seit VDE 0100-443 in Neuanlagen im Zählerschrank Pflicht!',
    articleId: 'installationszonen-erdung-spd',
  },
];

const SYMBOL_BY_ID = new Map<string, FormulaSymbolItem>(
  FORMULA_SYMBOLS.map((item) => [item.id, item]),
);

const SPECIFIC_LATEX_PATTERNS: Array<{ id: string; regex: RegExp }> = [
  { id: 'cosphi', regex: /\\cos\s*\\?varphi|\\cos\s*\\?phi/ },
  { id: 'phi', regex: /\\varphi|\\phi/ },
  { id: 'sqrt3', regex: /\\sqrt\{3\}/ },
  { id: 'dU', regex: /\\Delta\s*U/ },
  { id: 'I_dN', regex: /I_\{\\Delta\s*N\}/ },
  { id: 'U_hat', regex: /\\hat\{U\}/ },
  { id: 'ue', regex: /\\ddot\{u\}/ },
  { id: 'eta', regex: /\\eta/ },
  { id: 'tau', regex: /\\tau/ },
  { id: 'omega', regex: /\\omega/ },
  { id: 'gamma', regex: /\\gamma/ },
  { id: 'rho', regex: /\\rho/ },
  { id: 'ohm', regex: /\\Omega/ },
  { id: 'micro', regex: /\\mu/ },
  { id: 'X_L', regex: /X_\{\\text\{L\}\}|X_L\b/ },
  { id: 'X_C', regex: /X_\{\\text\{C\}\}|X_C\b/ },
  { id: 'P_V', regex: /P_\{\\text\{V\}\}|P_V\b/ },
  { id: 'R_V', regex: /R_\{\\text\{V\}\}|R_V\b/ },
  { id: 'U_L', regex: /U_\{\\text\{L\}\}|U_L\b/ },
  { id: 'Z_S', regex: /Z_\{\\text\{S\}\}|Z_S\b/ },
  { id: 'R_iso', regex: /R_\{\\text\{iso\}\}|R_iso\b/ },
  { id: 'R_PE', regex: /R_\{\\text\{PE\}\}|R_PE\b/ },
  { id: 'I_K', regex: /I_\{\\text\{K\}\}|I_K\b/ },
  { id: 'n_s', regex: /n_\{\\text\{s\}\}|n_s\b/ },
  { id: 'I_Z', regex: /I_\{\\text\{Z\}\}|I_Z\b/ },
  { id: 'I_B_cur', regex: /I_\{\\text\{B\}\}|I_B\b/ },
  { id: 'Phi_light', regex: /\\Phi/ },
  { id: 'eta_light', regex: /\\eta_\{\\text\{L\}\}/ },
  { id: 'U_Z', regex: /U_\{\\text\{Z\}\}|U_Z\b/ },
  { id: 'Q_ah', regex: /Q_\{\\text\{Ah\}\}|Q_Ah\b/ },
  { id: 'R_B', regex: /R_\{\\text\{B\}\}|R_B\b/ },
];

const SINGLE_LETTER_VARS: Array<{ id: string; letter: string }> = [
  { id: 'U', letter: 'U' },
  { id: 'I', letter: 'I' },
  { id: 'R', letter: 'R' },
  { id: 'G', letter: 'G' },
  { id: 'P', letter: 'P' },
  { id: 'W', letter: 'W' },
  { id: 'C', letter: 'C' },
  { id: 'L', letter: 'L' },
  { id: 'N', letter: 'N' },
  { id: 'f', letter: 'f' },
  { id: 'T', letter: 'T' },
  { id: 'Z', letter: 'Z' },
  { id: 'S', letter: 'S' },
  { id: 'A_area', letter: 'A' },
  { id: 'l_len', letter: 'l' },
  { id: 'n_speed', letter: 'n' },
  { id: 'p_poles', letter: 'p' },
  { id: 's_slip', letter: 's' },
  { id: 'M_torque', letter: 'M' },
  { id: 'E_lux', letter: 'E' },
];

function stripLatexForVariables(latex: string): string {
  // Remove unit/label text blocks and subscript text blocks so \text{V}, \text{kW}, \text{ab} don't trigger variable matches
  return latex
    .replace(/\\text\{[^}]*\}/g, ' ')
    .replace(/\\mathrm\{[^}]*\}/g, ' ')
    // Remove known specific multi-char tokens before single-letter checks
    .replace(/\\cos\s*\\?varphi|\\cos\s*\\?phi/g, ' ')
    .replace(/\\hat\{U\}/g, ' ')
    .replace(/\\Delta\s*U/g, ' ')
    .replace(/I_\{\\Delta\s*N\}/g, ' ')
    .replace(/X_\{[^}]*\}|P_\{[^}]*\}|R_\{[^}]*\}|U_\{[^}]*\}|Z_\{[^}]*\}|I_\{[^}]*\}|n_\{[^}]*\}|Q_\{[^}]*\}|\\eta_\{[^}]*\}/g, ' ')
    // Remove subscripts like _L, _S, _V, _K, _1
    .replace(/_[A-Za-z0-9]+/g, ' ')
    // Remove remaining LaTeX command names like \frac, \cdot, \sqrt
    .replace(/\\[A-Za-z]+/g, ' ')
    // Remove unit brackets or isolated braces
    .replace(/[{}]/g, ' ');
}

export function detectFormulaSymbolsInLatex(latex: string): FormulaSymbolItem[] {
  const found: FormulaSymbolItem[] = [];
  const seen = new Set<string>();

  const add = (id: string) => {
    if (seen.has(id)) return;
    const item = SYMBOL_BY_ID.get(id);
    if (!item) return;
    seen.add(id);
    found.push(item);
  };

  for (const { id, regex } of SPECIFIC_LATEX_PATTERNS) {
    if (regex.test(latex)) {
      add(id);
    }
  }

  // Distinguish Q (blind power when paired with S / P / var / sin) vs Q (charge when paired with C / I / t)
  const stripped = stripLatexForVariables(latex);
  const hasQ = /(?:^|[^A-Za-z])Q(?:$|[^A-Za-z])/.test(stripped);
  if (hasQ) {
    if (/\\sin|var|S|P/.test(latex)) {
      add('Q_reactive');
    } else {
      add('Q_charge');
    }
  }

  for (const { id, letter } of SINGLE_LETTER_VARS) {
    // Avoid adding generic base symbol if we only have its specialized form (e.g. X_L shouldn't trigger L)
    const re = new RegExp(`(?:^|[^A-Za-z])${letter}(?:$|[^A-Za-z])`);
    if (re.test(stripped)) {
      add(id);
    }
  }

  return found;
}

const PLAIN_TEXT_MARKERS: Array<{ id: string; regex: RegExp }> = [
  { id: 'eta', regex: /η/ },
  { id: 'tau', regex: /τ/ },
  { id: 'cosphi', regex: /cos\s*φ/ },
  { id: 'phi', regex: /φ/ },
  { id: 'gamma', regex: /γ/ },
  { id: 'rho', regex: /ρ/ },
  { id: 'omega', regex: /ω/ },
  { id: 'dU', regex: /ΔU/ },
  { id: 'I_dN', regex: /I_ΔN/ },
  { id: 'U_hat', regex: /Û/ },
  { id: 'sqrt3', regex: /√3/ },
  { id: 'ohm', regex: /Ω/ },
  { id: 'micro', regex: /µ/ },
  { id: 'X_L', regex: /\bX_L\b/ },
  { id: 'X_C', regex: /\bX_C\b/ },
  { id: 'Z_S', regex: /\bZ_S\b/ },
  { id: 'R_iso', regex: /\bR_iso\b/ },
  { id: 'R_PE', regex: /\bR_PE\b/ },
  { id: 'I_K', regex: /\bI_K\b/ },
  { id: 'n_s', regex: /\bn_s\b/ },
  { id: 'I_Z', regex: /\bI_Z\b/ },
  { id: 'I_B_cur', regex: /\bI_B\b/ },
  { id: 'Phi_light', regex: /Φ/ },
  { id: 'U_Z', regex: /\bU_Z\b/ },
  { id: 'Q_ah', regex: /\bQ_Ah\b/ },
  { id: 'R_B', regex: /\bR_B\b/ },
];

export function detectFormulaSymbolsInArticle(article: Article): FormulaSymbolItem[] {
  const found: FormulaSymbolItem[] = [];
  const seen = new Set<string>();

  const pushAll = (items: FormulaSymbolItem[]) => {
    for (const item of items) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        found.push(item);
      }
    }
  };

  for (const section of article.sections) {
    for (const f of section.formulas ?? []) {
      pushAll(detectFormulaSymbolsInLatex(f.latex));
    }
  }

  const plainParts: string[] = [article.title, article.keyTakeaway, article.summary];
  for (const section of article.sections) {
    if (section.paragraphs) plainParts.push(...section.paragraphs);
    if (section.bullets) plainParts.push(...section.bullets);
    if (section.callout) plainParts.push(section.callout.title, section.callout.body);
    if (section.table) {
      plainParts.push(...section.table.headers);
      for (const row of section.table.rows) plainParts.push(...row);
    }
  }
  const combined = plainParts.join(' ');
  for (const { id, regex } of PLAIN_TEXT_MARKERS) {
    if (regex.test(combined) && !seen.has(id)) {
      const item = SYMBOL_BY_ID.get(id);
      if (item) {
        seen.add(id);
        found.push(item);
      }
    }
  }

  return found;
}
