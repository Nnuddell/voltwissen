import type { DiagramId } from '../../types/content';

interface ElectroDiagramProps {
  id: DiagramId;
  caption?: string;
}

const DIAGRAM_LABELS: Record<DiagramId, string> = {
  'uri-triangle': 'URI-Dreieck für das Ohmsche Gesetz mit Spannung U oben, Widerstand R und Strom I unten',
  'series-circuit': 'Reihenschaltung zweier Widerstände R1 und R2 mit gemeinsamem Strom I und Teilspannungen U1, U2',
  'parallel-circuit': 'Parallelschaltung zweier Widerstände R1 und R2 an derselben Spannung U mit Zweigströmen I1 und I2',
  'led-resistor': 'LED-Schaltung mit Vorwiderstand R_V in Reihe an Gleichspannung',
  'rc-charge-curve': 'Ladekurve eines Kondensators im RC-Kreis mit Markierungen bei 1 Tau (63%) und 5 Tau (99%)',
  'sine-wave': 'Sinusförmige Wechselspannung über eine Periode T = 20 ms mit Effektivwert und Scheitelwert',
  'power-triangle': 'Leistungsdreieck mit Wirkleistung P, Blindleistung Q, Scheinleistung S und Phasenwinkel Phi',
  'star-delta': 'Vergleich zwischen Sternschaltung Y mit Neutralleiter und Dreieckschaltung Delta',
  'five-safety-rules': 'Die fünf Sicherheitsregeln nach DIN VDE 0105-100 in richtiger Reihenfolge',
  'tn-cs-network': 'Schematische Darstellung eines TN-C-S-Netzes mit Auftrennung von PEN in PE und N',
  'multimeter-measurement': 'Spannungsmessung parallel zum Verbraucher und Strommessung in Reihe',
  'circuit-symbols': 'Wichtige Schaltzeichen nach DIN EN 60617',
};

function UriTriangleSvg() {
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-sm mx-auto" role="img" aria-label={DIAGRAM_LABELS['uri-triangle']}>
      <polygon
        points="180,18 42,196 318,196"
        className="fill-amber-50 dark:fill-slate-800 stroke-amber-500 dark:stroke-amber-400"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <line x1="104" y1="116" x2="256" y2="116" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="3" />
      <line x1="180" y1="116" x2="180" y2="196" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="3" />
      <text x="180" y="92" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="38">U</text>
      <text x="128" y="172" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="34">R</text>
      <text x="232" y="172" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="34">I</text>
      <text x="180" y="166" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-bold" fontSize="22">·</text>
      <text x="64" y="64" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="13" fontWeight="600">U = R · I</text>
      <text x="296" y="64" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="13" fontWeight="600">I = U / R</text>
      <text x="296" y="84" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="13" fontWeight="600">R = U / I</text>
    </svg>
  );
}

function SeriesCircuitSvg() {
  return (
    <svg viewBox="0 0 420 175" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['series-circuit']}>
      {/* Main loop */}
      <polyline points="60,120 60,48 115,48" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="115" y="34" width="70" height="28" rx="3" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="150" y="53" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="14">R₁</text>
      <line x1="185" y1="48" x2="235" y2="48" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="235" y="34" width="70" height="28" rx="3" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="270" y="53" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="14">R₂</text>
      <polyline points="305,48 360,48 360,120" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Voltage source */}
      <line x1="60" y1="120" x2="188" y2="120" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <line x1="188" y1="104" x2="188" y2="136" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" />
      <line x1="202" y1="112" x2="202" y2="128" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="4.5" />
      <line x1="202" y1="120" x2="360" y2="120" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <text x="177" y="102" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="12">+</text>
      <text x="208" y="102" className="fill-slate-500 dark:fill-slate-400 font-bold" fontSize="13">−</text>
      <text x="195" y="156" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="13">U_ges</text>
      {/* Current arrow */}
      <line x1="80" y1="36" x2="106" y2="36" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
      <polygon points="106,31 114,36 106,41" className="fill-emerald-600 dark:fill-emerald-400" />
      <text x="95" y="25" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">I</text>
      {/* Partial voltages */}
      <line x1="118" y1="78" x2="182" y2="78" className="stroke-amber-500" strokeWidth="2" />
      <polygon points="178,74 186,78 178,82" className="fill-amber-500" />
      <text x="150" y="95" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="12">U₁</text>
      <line x1="238" y1="78" x2="302" y2="78" className="stroke-amber-500" strokeWidth="2" />
      <polygon points="298,74 306,78 298,82" className="fill-amber-500" />
      <text x="270" y="95" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="12">U₂</text>
    </svg>
  );
}

function ParallelCircuitSvg() {
  return (
    <svg viewBox="0 0 420 190" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['parallel-circuit']}>
      {/* Top & bottom rails */}
      <line x1="65" y1="36" x2="340" y2="36" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <line x1="65" y1="156" x2="340" y2="156" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Source on left */}
      <line x1="65" y1="36" x2="65" y2="86" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <line x1="50" y1="86" x2="80" y2="86" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" />
      <line x1="56" y1="98" x2="74" y2="98" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="4.5" />
      <line x1="65" y1="98" x2="65" y2="156" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <text x="34" y="98" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="14">U</text>
      {/* Branch 1 */}
      <circle cx="205" cy="36" r="4" className="fill-slate-700 dark:fill-slate-200" />
      <circle cx="205" cy="156" r="4" className="fill-slate-700 dark:fill-slate-200" />
      <line x1="205" y1="36" x2="205" y2="66" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="190" y="66" width="30" height="60" rx="3" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="205" y="101" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="13">R₁</text>
      <line x1="205" y1="126" x2="205" y2="156" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Branch 2 */}
      <line x1="340" y1="36" x2="340" y2="66" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="325" y="66" width="30" height="60" rx="3" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="340" y="101" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="13">R₂</text>
      <line x1="340" y1="126" x2="340" y2="156" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Current arrows */}
      <line x1="115" y1="24" x2="148" y2="24" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
      <polygon points="148,19 156,24 148,29" className="fill-emerald-600 dark:fill-emerald-400" />
      <text x="132" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">I_ges</text>
      <polygon points="180,55 184,63 188,55" className="fill-emerald-600 dark:fill-emerald-400" />
      <line x1="184" y1="42" x2="184" y2="57" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
      <text x="169" y="55" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">I₁</text>
      <polygon points="315,55 319,63 323,55" className="fill-emerald-600 dark:fill-emerald-400" />
      <line x1="319" y1="42" x2="319" y2="57" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
      <text x="304" y="55" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">I₂</text>
      <text x="272" y="180" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="12">U_ges = U₁ = U₂ · I_ges = I₁ + I₂</text>
    </svg>
  );
}

function LedResistorSvg() {
  return (
    <svg viewBox="0 0 420 175" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['led-resistor']}>
      {/* Plus rail */}
      <circle cx="52" cy="48" r="5" className="fill-none stroke-rose-500" strokeWidth="2.5" />
      <text x="34" y="53" textAnchor="middle" className="fill-rose-500 font-bold" fontSize="15">+</text>
      <line x1="57" y1="48" x2="120" y2="48" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Resistor R_V */}
      <rect x="120" y="34" width="76" height="28" rx="3" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="158" y="53" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="13">R_V</text>
      <polyline points="196,48 310,48 310,72" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* LED triangle pointing down */}
      <polygon points="292,72 328,72 310,104" className="fill-emerald-100 dark:fill-emerald-900/50 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
      <line x1="292" y1="104" x2="328" y2="104" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" />
      {/* Light rays */}
      <line x1="334" y1="78" x2="354" y2="66" className="stroke-amber-500" strokeWidth="2" />
      <polygon points="350,64 358,64 354,71" className="fill-amber-500" />
      <line x1="338" y1="90" x2="358" y2="78" className="stroke-amber-500" strokeWidth="2" />
      <polygon points="354,76 362,76 358,83" className="fill-amber-500" />
      <text x="276" y="75" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">A (+)</text>
      <text x="276" y="109" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">K (−)</text>
      <polyline points="310,104 310,136 57,136" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <circle cx="52" cy="136" r="5" className="fill-none stroke-slate-500" strokeWidth="2.5" />
      <text x="34" y="141" textAnchor="middle" className="fill-slate-500 font-bold" fontSize="15">−</text>
      <text x="158" y="84" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-medium" fontSize="12">U_V = U_ges − U_LED</text>
      <text x="366" y="114" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">LED</text>
      <text x="52" y="96" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="12">U_ges</text>
    </svg>
  );
}

function RcChargeCurveSvg() {
  // u(t) = 1 - exp(-t)
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const t = i / 10; // 0..5 tau
    const x = 52 + t * 62;
    const y = 160 - (1 - Math.exp(-t)) * 125;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const y1Tau = 160 - (1 - Math.exp(-1)) * 125;
  const y5Tau = 160 - (1 - Math.exp(-5)) * 125;
  return (
    <svg viewBox="0 0 410 198" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['rc-charge-curve']}>
      {/* Grid */}
      <line x1="52" y1="35" x2="375" y2="35" className="stroke-slate-300 dark:stroke-slate-600" strokeDasharray="5 5" strokeWidth="1.5" />
      <line x1="114" y1="160" x2="114" y2={y1Tau} className="stroke-amber-400" strokeDasharray="4 4" strokeWidth="1.5" />
      <line x1="52" y1={y1Tau} x2="114" y2={y1Tau} className="stroke-amber-400" strokeDasharray="4 4" strokeWidth="1.5" />
      <line x1="362" y1="160" x2="362" y2={y5Tau} className="stroke-emerald-400" strokeDasharray="4 4" strokeWidth="1.5" />
      {/* Axes */}
      <line x1="52" y1="160" x2="386" y2="160" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <line x1="52" y1="160" x2="52" y2="20" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      {/* Curve */}
      <polyline points={pts.join(' ')} fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="3.5" strokeLinecap="round" />
      {/* Highlight points */}
      <circle cx="114" cy={y1Tau} r="5" className="fill-amber-500" />
      <circle cx="362" cy={y5Tau} r="5" className="fill-emerald-500" />
      {/* Labels */}
      <text x="44" y="39" textAnchor="end" className="fill-slate-600 dark:fill-slate-300" fontSize="11">100%</text>
      <text x="44" y={y1Tau + 4} textAnchor="end" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="11">63%</text>
      <text x="114" y="178" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-semibold" fontSize="12">1τ</text>
      <text x="176" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">2τ</text>
      <text x="238" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">3τ</text>
      <text x="300" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">4τ</text>
      <text x="362" y="178" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="12">5τ</text>
      <text x="348" y={y5Tau - 10} textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="11">99,3 % voll</text>
      <text x="18" y="95" textAnchor="middle" transform="rotate(-90 18 95)" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="12">u_C / U₀</text>
    </svg>
  );
}

function SineWaveSvg() {
  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const rad = (i / 72) * Math.PI * 2;
    const x = 48 + (i / 72) * 320;
    const y = 104 - Math.sin(rad) * 68;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const yRms = 104 - (68 / Math.SQRT2);
  return (
    <svg viewBox="0 0 410 205" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['sine-wave']}>
      {/* RMS line */}
      <line x1="48" y1={yRms} x2="368" y2={yRms} className="stroke-emerald-500" strokeDasharray="6 4" strokeWidth="2" />
      <text x="368" y={yRms - 6} textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 font-semibold" fontSize="11">U_eff (230 V)</text>
      {/* Axes */}
      <line x1="48" y1="104" x2="386" y2="104" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
      <line x1="48" y1="22" x2="48" y2="186" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
      {/* Sine wave */}
      <polyline points={pts.join(' ')} fill="none" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth="3.5" />
      {/* Peak marker */}
      <line x1="128" y1="104" x2="128" y2="36" className="stroke-amber-500" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="128" cy="36" r="4.5" className="fill-amber-500" />
      <text x="128" y="25" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="12">Û ≈ 325 V</text>
      {/* Period brace */}
      <line x1="48" y1="184" x2="368" y2="184" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="208" y="198" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="12">Periode T = 20 ms (f = 50 Hz)</text>
      <text x="208" y="120" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">10 ms</text>
    </svg>
  );
}

function PowerTriangleSvg() {
  return (
    <svg viewBox="0 0 380 205" className="w-full max-w-sm mx-auto" role="img" aria-label={DIAGRAM_LABELS['power-triangle']}>
      <polygon
        points="54,164 300,164 300,40"
        className="fill-violet-50 dark:fill-slate-800 stroke-none"
      />
      {/* P */}
      <line x1="54" y1="164" x2="300" y2="164" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="4" />
      {/* Q */}
      <line x1="300" y1="164" x2="300" y2="40" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="4" />
      {/* S */}
      <line x1="54" y1="164" x2="300" y2="40" className="stroke-violet-600 dark:stroke-violet-400" strokeWidth="4" />
      {/* Right angle symbol */}
      <polyline points="282,164 282,146 300,146" fill="none" className="stroke-slate-500" strokeWidth="2" />
      {/* Angle arc */}
      <path d="M 104,164 A 50,50 0 0,0 98,141" fill="none" className="stroke-amber-500" strokeWidth="2.5" />
      <text x="114" y="154" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="14">φ</text>
      <text x="176" y="188" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="14">Wirkleistung P [W]</text>
      <text x="312" y="106" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="14">Q [var]</text>
      <text x="150" y="92" textAnchor="middle" transform="rotate(-26.8 150 92)" className="fill-violet-600 dark:fill-violet-400 font-bold" fontSize="14">Scheinleistung S [VA]</text>
    </svg>
  );
}

function StarDeltaSvg() {
  return (
    <svg viewBox="0 0 430 190" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['star-delta']}>
      {/* Star (Y) */}
      <text x="108" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-bold" fontSize="14">Sternschaltung (Y)</text>
      <line x1="108" y1="104" x2="108" y2="44" className="stroke-amber-500" strokeWidth="3.5" />
      <line x1="108" y1="104" x2="54" y2="146" className="stroke-sky-500" strokeWidth="3.5" />
      <line x1="108" y1="104" x2="162" y2="146" className="stroke-violet-500" strokeWidth="3.5" />
      <circle cx="108" cy="104" r="5" className="fill-slate-800 dark:fill-slate-100" />
      <text x="108" y="38" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="12">L1</text>
      <text x="42" y="156" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="12">L2</text>
      <text x="174" y="156" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 font-bold" fontSize="12">L3</text>
      <text x="122" y="108" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11">N</text>
      <text x="108" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">U_Strang = 230 V · I_L = I_S</text>

      {/* Divider */}
      <line x1="215" y1="22" x2="215" y2="178" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" strokeWidth="1.5" />

      {/* Delta */}
      <text x="322" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-bold" fontSize="14">Dreieckschaltung (Δ)</text>
      <polygon points="322,46 266,144 378,144" fill="none" className="stroke-rose-500 dark:stroke-rose-400" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="322" cy="46" r="4.5" className="fill-amber-500" />
      <circle cx="266" cy="144" r="4.5" className="fill-sky-500" />
      <circle cx="378" cy="144" r="4.5" className="fill-violet-500" />
      <text x="322" y="38" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-bold" fontSize="12">L1</text>
      <text x="252" y="156" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="12">L2</text>
      <text x="392" y="156" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 font-bold" fontSize="12">L3</text>
      <text x="322" y="114" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-semibold" fontSize="12">400 V / Strang</text>
      <text x="322" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">U_Strang = 400 V · I_L = √3 · I_S</text>
    </svg>
  );
}

function FiveSafetyRulesSvg() {
  const rules = [
    { n: '1', t: 'Freischalten', c: 'fill-rose-500' },
    { n: '2', t: 'Gegen Wiedereinschalten sichern', c: 'fill-orange-500' },
    { n: '3', t: 'Spannungsfreiheit feststellen', c: 'fill-amber-500' },
    { n: '4', t: 'Erden und kurzschließen', c: 'fill-emerald-500' },
    { n: '5', t: 'Benachbarte Teile abdecken', c: 'fill-sky-500' },
  ];
  return (
    <svg viewBox="0 0 420 220" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['five-safety-rules']}>
      {rules.map((r, i) => {
        const y = 14 + i * 41;
        return (
          <g key={r.n}>
            <rect x="14" y={y} width="392" height="33" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
            <circle cx="38" cy={y + 16.5} r="11" className={r.c} />
            <text x="38" y={y + 21} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">{r.n}</text>
            <text x="62" y={y + 21} className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="14">{r.t}</text>
          </g>
        );
      })}
    </svg>
  );
}

function TnCsNetworkSvg() {
  return (
    <svg viewBox="0 0 440 190" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['tn-cs-network']}>
      {/* Trafo box */}
      <rect x="14" y="34" width="60" height="106" rx="6" className="fill-slate-100 dark:fill-slate-800 stroke-slate-500" strokeWidth="2" />
      <text x="44" y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-bold" fontSize="12">Trafo</text>
      {/* L1-L3 */}
      <line x1="74" y1="50" x2="412" y2="50" stroke="#92400e" strokeWidth="2.5" />
      <text x="418" y="54" className="fill-slate-700 dark:fill-slate-200 font-semibold" fontSize="11">L1</text>
      <line x1="74" y1="70" x2="412" y2="70" className="stroke-slate-700 dark:fill-slate-300" strokeWidth="2.5" />
      <text x="418" y="74" className="fill-slate-700 dark:fill-slate-200 font-semibold" fontSize="11">L2</text>
      <line x1="74" y1="90" x2="412" y2="90" stroke="#64748b" strokeWidth="2.5" />
      <text x="418" y="94" className="fill-slate-700 dark:fill-slate-200 font-semibold" fontSize="11">L3</text>
      {/* PEN line (TN-C part) */}
      <line x1="74" y1="126" x2="215" y2="126" stroke="#16a34a" strokeWidth="3.5" />
      <line x1="74" y1="126" x2="215" y2="126" stroke="#eab308" strokeWidth="3.5" strokeDasharray="8 8" />
      <text x="145" y="116" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="11">PEN (min. 10 mm² Cu)</text>
      {/* Trafo ground */}
      <line x1="94" y1="126" x2="94" y2="152" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
      <line x1="80" y1="152" x2="108" y2="152" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
      <line x1="86" y1="158" x2="102" y2="158" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
      <line x1="91" y1="164" x2="97" y2="164" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      {/* Split node */}
      <circle cx="215" cy="126" r="5" className="fill-emerald-500" />
      <line x1="215" y1="16" x2="215" y2="176" className="stroke-slate-400" strokeDasharray="4 4" strokeWidth="1.5" />
      {/* N (blue) */}
      <polyline points="215,126 245,112 412,112" fill="none" stroke="#2563eb" strokeWidth="2.5" />
      <text x="418" y="116" className="fill-blue-600 dark:fill-blue-400 font-bold" fontSize="11">N</text>
      {/* PE (green-yellow) */}
      <polyline points="215,126 245,144 412,144" fill="none" stroke="#16a34a" strokeWidth="3" />
      <polyline points="215,126 245,144 412,144" fill="none" stroke="#eab308" strokeWidth="3" strokeDasharray="8 8" />
      <text x="418" y="148" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="11">PE</text>
      {/* Labels */}
      <text x="145" y="24" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-bold" fontSize="12">TN-C Teil</text>
      <text x="320" y="24" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-bold" fontSize="12">TN-S Teil (RCD möglich)</text>
      <text x="320" y="172" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-semibold" fontSize="10.5">PE &amp; N nie wieder verbinden!</text>
    </svg>
  );
}

function MultimeterMeasurementSvg() {
  return (
    <svg viewBox="0 0 430 185" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['multimeter-measurement']}>
      {/* Left: Voltmeter parallel */}
      <text x="108" y="22" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="13">Spannung: PARALLEL</text>
      <line x1="40" y1="68" x2="176" y2="68" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="78" y="54" width="60" height="28" rx="3" className="fill-slate-100 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-300" strokeWidth="2" />
      <text x="108" y="73" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="12">Last</text>
      <polyline points="56,68 56,126 88,126" fill="none" className="stroke-sky-500" strokeWidth="2.5" />
      <polyline points="160,68 160,126 128,126" fill="none" className="stroke-sky-500" strokeWidth="2.5" />
      <circle cx="108" cy="126" r="20" className="fill-sky-50 dark:fill-slate-800 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
      <text x="108" y="132" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-bold" fontSize="16">V</text>
      <text x="108" y="168" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">R_i sehr groß (≈ 10 MΩ)</text>

      {/* Divider */}
      <line x1="215" y1="18" x2="215" y2="175" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" strokeWidth="1.5" />

      {/* Right: Amperemeter series */}
      <text x="322" y="22" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="13">Strom: IN REIHE</text>
      <line x1="238" y1="92" x2="262" y2="92" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <circle cx="282" cy="92" r="20" className="fill-emerald-50 dark:fill-slate-800 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
      <text x="282" y="98" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-bold" fontSize="16">A</text>
      <line x1="302" y1="92" x2="328" y2="92" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <rect x="328" y="78" width="60" height="28" rx="3" className="fill-slate-100 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-300" strokeWidth="2" />
      <text x="358" y="97" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-semibold" fontSize="12">Last</text>
      <line x1="388" y1="92" x2="412" y2="92" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
      <text x="322" y="168" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="11">R_i sehr klein (≈ 0 Ω)</text>
    </svg>
  );
}

function CircuitSymbolsSvg() {
  return (
    <svg viewBox="0 0 430 198" className="w-full max-w-md mx-auto" role="img" aria-label={DIAGRAM_LABELS['circuit-symbols']}>
      {/* Row 1 */}
      {/* Resistor */}
      <g transform="translate(15, 22)">
        <line x1="0" y1="22" x2="22" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <rect x="22" y="11" width="46" height="22" className="fill-none stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="68" y1="22" x2="90" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <text x="45" y="54" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Widerstand</text>
      </g>
      {/* Capacitor */}
      <g transform="translate(160, 22)">
        <line x1="0" y1="22" x2="38" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="38" y1="6" x2="38" y2="38" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" />
        <line x1="50" y1="6" x2="50" y2="38" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" />
        <line x1="50" y1="22" x2="90" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <text x="45" y="54" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Kondensator</text>
      </g>
      {/* Diode */}
      <g transform="translate(305, 22)">
        <line x1="0" y1="22" x2="30" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <polygon points="30,8 30,36 56,22" className="fill-none stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="56" y1="8" x2="56" y2="36" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="56" y1="22" x2="90" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <text x="45" y="54" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Diode</text>
      </g>

      {/* Row 2 */}
      {/* Lamp */}
      <g transform="translate(15, 110)">
        <line x1="0" y1="22" x2="27" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <circle cx="45" cy="22" r="18" className="fill-none stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="32" y1="9" x2="58" y2="35" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="58" y1="9" x2="32" y2="35" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <line x1="63" y1="22" x2="90" y2="22" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
        <text x="45" y="56" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Leuchte</text>
      </g>
      {/* NO contact (Schließer) */}
      <g transform="translate(160, 110)">
        <line x1="0" y1="22" x2="28" y2="22" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
        <line x1="28" y1="22" x2="60" y2="6" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
        <line x1="62" y1="22" x2="90" y2="22" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
        <circle cx="28" cy="22" r="3" className="fill-emerald-600 dark:fill-emerald-400" />
        <circle cx="62" cy="22" r="3" className="fill-emerald-600 dark:fill-emerald-400" />
        <text x="45" y="56" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Schließer (13–14)</text>
      </g>
      {/* NC contact (Öffner) */}
      <g transform="translate(305, 110)">
        <line x1="0" y1="22" x2="28" y2="22" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.5" />
        <line x1="28" y1="22" x2="64" y2="12" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.5" />
        <line x1="60" y1="6" x2="60" y2="22" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.5" />
        <line x1="60" y1="22" x2="90" y2="22" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2.5" />
        <text x="45" y="56" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-semibold" fontSize="11.5">Öffner (11–12)</text>
      </g>
    </svg>
  );
}

export function ElectroDiagram({ id, caption }: ElectroDiagramProps) {
  const renderSvg = () => {
    switch (id) {
      case 'uri-triangle':
        return <UriTriangleSvg />;
      case 'series-circuit':
        return <SeriesCircuitSvg />;
      case 'parallel-circuit':
        return <ParallelCircuitSvg />;
      case 'led-resistor':
        return <LedResistorSvg />;
      case 'rc-charge-curve':
        return <RcChargeCurveSvg />;
      case 'sine-wave':
        return <SineWaveSvg />;
      case 'power-triangle':
        return <PowerTriangleSvg />;
      case 'star-delta':
        return <StarDeltaSvg />;
      case 'five-safety-rules':
        return <FiveSafetyRulesSvg />;
      case 'tn-cs-network':
        return <TnCsNetworkSvg />;
      case 'multimeter-measurement':
        return <MultimeterMeasurementSvg />;
      case 'circuit-symbols':
        return <CircuitSymbolsSvg />;
    }
  };

  return (
    <figure className="my-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-4 shadow-sm">
      {renderSvg()}
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
