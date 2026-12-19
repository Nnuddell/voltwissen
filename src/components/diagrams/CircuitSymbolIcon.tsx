import type { CircuitSymbolId } from '../../content/symbols';

export function CircuitSymbolIcon({
  id,
  className = 'w-full h-14',
}: {
  id: CircuitSymbolId;
  className?: string;
}) {
  const stroke = 'currentColor';
  const sw = 2.8;

  const renderShape = () => {
    switch (id) {
      case 'resistor':
        return (
          <>
            <line x1="6" y1="30" x2="24" y2="30" stroke={stroke} strokeWidth={sw} />
            <rect x="24" y="18" width="52" height="24" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="76" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'potentiometer':
        return (
          <>
            <line x1="6" y1="34" x2="24" y2="34" stroke={stroke} strokeWidth={sw} />
            <rect x="24" y="22" width="52" height="24" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="76" y1="34" x2="94" y2="34" stroke={stroke} strokeWidth={sw} />
            <polyline points="50,6 50,20" fill="none" className="stroke-amber-500" strokeWidth={sw} />
            <polygon points="44,15 56,15 50,22" className="fill-amber-500" />
          </>
        );
      case 'capacitor':
        return (
          <>
            <line x1="6" y1="30" x2="43" y2="30" stroke={stroke} strokeWidth={sw} />
            <line x1="43" y1="10" x2="43" y2="50" stroke={stroke} strokeWidth="3.5" />
            <line x1="57" y1="10" x2="57" y2="50" stroke={stroke} strokeWidth="3.5" />
            <line x1="57" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'inductor':
        return (
          <>
            <line x1="6" y1="34" x2="18" y2="34" stroke={stroke} strokeWidth={sw} />
            <path
              d="M18,34 A8,10 0 0,1 34,34 A8,10 0 0,1 50,34 A8,10 0 0,1 66,34 A8,10 0 0,1 82,34"
              fill="none"
              stroke={stroke}
              strokeWidth={sw}
            />
            <line x1="82" y1="34" x2="94" y2="34" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'diode':
        return (
          <>
            <line x1="6" y1="30" x2="34" y2="30" stroke={stroke} strokeWidth={sw} />
            <polygon points="34,14 34,46 64,30" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="64" y1="14" x2="64" y2="46" stroke={stroke} strokeWidth="3.2" />
            <line x1="64" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'led':
        return (
          <>
            <line x1="6" y1="34" x2="30" y2="34" stroke={stroke} strokeWidth={sw} />
            <polygon points="30,19 30,49 58,34" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="58" y1="19" x2="58" y2="49" stroke={stroke} strokeWidth="3.2" />
            <line x1="58" y1="34" x2="94" y2="34" stroke={stroke} strokeWidth={sw} />
            <line x1="52" y1="14" x2="64" y2="5" className="stroke-amber-500" strokeWidth="2.2" />
            <polygon points="60,4 67,4 64,10" className="fill-amber-500" />
            <line x1="63" y1="20" x2="75" y2="11" className="stroke-amber-500" strokeWidth="2.2" />
            <polygon points="71,10 78,10 75,16" className="fill-amber-500" />
          </>
        );
      case 'lamp':
        return (
          <>
            <line x1="6" y1="30" x2="30" y2="30" stroke={stroke} strokeWidth={sw} />
            <circle cx="50" cy="30" r="20" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="36" y1="16" x2="64" y2="44" stroke={stroke} strokeWidth={sw} />
            <line x1="64" y1="16" x2="36" y2="44" stroke={stroke} strokeWidth={sw} />
            <line x1="70" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'switch-no':
        return (
          <>
            <line x1="6" y1="36" x2="32" y2="36" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <line x1="32" y1="36" x2="66" y2="14" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <line x1="68" y1="36" x2="94" y2="36" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <circle cx="32" cy="36" r="3.2" className="fill-emerald-600 dark:fill-emerald-400" />
            <circle cx="68" cy="36" r="3.2" className="fill-emerald-600 dark:fill-emerald-400" />
          </>
        );
      case 'switch-nc':
        return (
          <>
            <line x1="6" y1="36" x2="32" y2="36" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={sw} />
            <line x1="32" y1="36" x2="70" y2="21" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={sw} />
            <line x1="66" y1="13" x2="66" y2="36" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={sw} />
            <line x1="66" y1="36" x2="94" y2="36" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={sw} />
            <circle cx="32" cy="36" r="3" className="fill-rose-600 dark:fill-rose-400" />
          </>
        );
      case 'switch-toggle':
        return (
          <>
            <circle cx="42" cy="36" r="8" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="48" y1="30" x2="66" y2="10" stroke={stroke} strokeWidth={sw} />
            <line x1="66" y1="10" x2="76" y2="18" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'switch-changeover':
        return (
          <>
            <circle cx="50" cy="30" r="8" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="56" y1="24" x2="72" y2="8" stroke={stroke} strokeWidth={sw} />
            <line x1="72" y1="8" x2="80" y2="14" stroke={stroke} strokeWidth={sw} />
            <line x1="44" y1="36" x2="28" y2="52" stroke={stroke} strokeWidth={sw} />
            <line x1="28" y1="52" x2="20" y2="46" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'fuse':
        return (
          <>
            <line x1="6" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
            <rect x="24" y="18" width="52" height="24" fill="none" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'mcb':
        return (
          <>
            <line x1="6" y1="32" x2="32" y2="32" stroke={stroke} strokeWidth={sw} />
            <line x1="32" y1="32" x2="64" y2="14" stroke={stroke} strokeWidth={sw} />
            <line x1="66" y1="32" x2="94" y2="32" stroke={stroke} strokeWidth={sw} />
            {/* Thermal & magnetic symbol */}
            <rect x="38" y="38" width="12" height="10" fill="none" className="stroke-amber-500" strokeWidth="2.2" />
            <polyline points="54,38 54,48 66,48 66,38" fill="none" className="stroke-sky-500" strokeWidth="2.2" />
            <line x1="48" y1="24" x2="48" y2="38" className="stroke-slate-400" strokeWidth="1.5" strokeDasharray="3 2" />
          </>
        );
      case 'rcd':
        return (
          <>
            <line x1="12" y1="20" x2="88" y2="20" stroke={stroke} strokeWidth="2.4" />
            <line x1="12" y1="36" x2="88" y2="36" className="stroke-sky-500" strokeWidth="2.4" />
            <ellipse cx="48" cy="28" rx="14" ry="20" fill="none" className="stroke-amber-500" strokeWidth="2.6" />
            <line x1="62" y1="28" x2="74" y2="28" className="stroke-amber-500" strokeWidth="2" strokeDasharray="3 2" />
            <text x="48" y="57" textAnchor="middle" fill={stroke} fontSize="9.5" fontWeight="700">IΔ</text>
          </>
        );
      case 'contactor-coil':
        return (
          <>
            <line x1="6" y1="30" x2="26" y2="30" stroke={stroke} strokeWidth={sw} />
            <rect x="26" y="14" width="48" height="32" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="74" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
            <text x="16" y="23" textAnchor="middle" fill={stroke} fontSize="9" fontWeight="700">A1</text>
            <text x="84" y="23" textAnchor="middle" fill={stroke} fontSize="9" fontWeight="700">A2</text>
          </>
        );
      case 'transformer':
        return (
          <>
            <circle cx="38" cy="30" r="18" fill="none" stroke={stroke} strokeWidth={sw} />
            <circle cx="62" cy="30" r="18" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="6" y1="30" x2="20" y2="30" stroke={stroke} strokeWidth={sw} />
            <line x1="80" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'motor':
        return (
          <>
            <circle cx="50" cy="32" r="20" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="40" y1="4" x2="40" y2="14" stroke={stroke} strokeWidth="2.4" />
            <line x1="50" y1="4" x2="50" y2="12" stroke={stroke} strokeWidth="2.4" />
            <line x1="60" y1="4" x2="60" y2="14" stroke={stroke} strokeWidth="2.4" />
            <text x="50" y="32" textAnchor="middle" fill={stroke} fontSize="14" fontWeight="800">M</text>
            <text x="50" y="45" textAnchor="middle" fill={stroke} fontSize="9" fontWeight="700">3~</text>
          </>
        );
      case 'ground-pe':
        return (
          <>
            <line x1="50" y1="8" x2="50" y2="30" stroke="#16a34a" strokeWidth="3.2" />
            <line x1="28" y1="30" x2="72" y2="30" stroke="#16a34a" strokeWidth="3.2" />
            <line x1="36" y1="39" x2="64" y2="39" stroke="#eab308" strokeWidth="3.2" />
            <line x1="44" y1="48" x2="56" y2="48" stroke="#16a34a" strokeWidth="3.2" />
          </>
        );
      case 'zener-diode':
        return (
          <>
            <line x1="6" y1="30" x2="34" y2="30" stroke={stroke} strokeWidth={sw} />
            <polygon points="34,14 34,46 62,30" fill="none" stroke={stroke} strokeWidth={sw} />
            <polyline points="56,12 62,16 62,44 68,48" fill="none" className="stroke-fuchsia-500" strokeWidth="3.2" />
            <line x1="62" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
          </>
        );
      case 'transistor-npn':
        return (
          <>
            <circle cx="52" cy="30" r="22" fill="none" className="stroke-slate-400" strokeWidth="2" />
            <line x1="12" y1="30" x2="40" y2="30" stroke={stroke} strokeWidth={sw} />
            <line x1="40" y1="15" x2="40" y2="45" stroke={stroke} strokeWidth="3.5" />
            <polyline points="40,22 60,12 60,4" fill="none" stroke={stroke} strokeWidth={sw} />
            <polyline points="40,38 60,48 60,56" fill="none" stroke={stroke} strokeWidth={sw} />
            <polygon points="51,47 60,48 56,40" className="fill-amber-500" />
            <text x="16" y="24" fill={stroke} fontSize="8.5" fontWeight="700">B</text>
            <text x="66" y="13" fill={stroke} fontSize="8.5" fontWeight="700">C</text>
            <text x="66" y="53" fill={stroke} fontSize="8.5" fontWeight="700">E</text>
          </>
        );
      case 'mosfet':
        return (
          <>
            <line x1="12" y1="38" x2="36" y2="38" stroke={stroke} strokeWidth={sw} />
            <line x1="36" y1="14" x2="36" y2="46" stroke={stroke} strokeWidth="2.8" />
            {/* Broken channel */}
            <line x1="44" y1="12" x2="44" y2="21" className="stroke-sky-500" strokeWidth="3" />
            <line x1="44" y1="25" x2="44" y2="35" className="stroke-sky-500" strokeWidth="3" />
            <line x1="44" y1="39" x2="44" y2="48" className="stroke-sky-500" strokeWidth="3" />
            <polyline points="44,16 64,16 64,4" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="44" y1="30" x2="64" y2="30" stroke={stroke} strokeWidth="2.2" />
            <polyline points="64,30 64,56" fill="none" stroke={stroke} strokeWidth={sw} />
            <line x1="44" y1="44" x2="64" y2="44" stroke={stroke} strokeWidth={sw} />
            <text x="16" y="32" fill={stroke} fontSize="8.5" fontWeight="700">G</text>
            <text x="71" y="13" fill={stroke} fontSize="8.5" fontWeight="700">D</text>
            <text x="71" y="52" fill={stroke} fontSize="8.5" fontWeight="700">S</text>
          </>
        );
      case 'opamp':
        return (
          <>
            <line x1="6" y1="20" x2="26" y2="20" stroke={stroke} strokeWidth={sw} />
            <line x1="6" y1="40" x2="26" y2="40" stroke={stroke} strokeWidth={sw} />
            <polygon points="26,8 26,52 74,30" fill="none" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
            <line x1="74" y1="30" x2="94" y2="30" stroke={stroke} strokeWidth={sw} />
            <text x="34" y="24" fill={stroke} fontSize="11" fontWeight="800">+</text>
            <text x="34" y="44" fill={stroke} fontSize="12" fontWeight="800">−</text>
          </>
        );
      case 'pushbutton-no':
        return (
          <>
            <line x1="6" y1="40" x2="32" y2="40" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <line x1="32" y1="40" x2="66" y2="18" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <line x1="68" y1="40" x2="94" y2="40" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={sw} />
            <line x1="48" y1="29" x2="48" y2="10" className="stroke-slate-500" strokeWidth="1.8" strokeDasharray="3 2" />
            <polyline points="40,10 56,10" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" />
          </>
        );
      case 'surge-protector':
        return (
          <>
            <line x1="50" y1="4" x2="50" y2="16" stroke={stroke} strokeWidth={sw} />
            <rect x="34" y="16" width="32" height="28" fill="none" className="stroke-amber-500" strokeWidth={sw} />
            <polyline points="53,21 43,31 50,31 47,40 57,29 50,29" fill="none" className="stroke-amber-500" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="50" y1="44" x2="50" y2="56" stroke="#16a34a" strokeWidth={sw} />
            <line x1="40" y1="56" x2="60" y2="56" stroke="#16a34a" strokeWidth="2.5" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 60" className={className} aria-hidden="true">
      {renderShape()}
    </svg>
  );
}
