import React from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Home,
  PlusCircle,
  Search,
  WifiOff,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { navigate } from '../lib/router';

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  matches: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Start',
    path: '/',
    icon: <Home className="w-5 h-5" />,
    matches: (p) => p === '/',
  },
  {
    id: 'wissen',
    label: 'Wissen',
    path: '/wissen',
    icon: <BookOpen className="w-5 h-5" />,
    matches: (p) => p.startsWith('/wissen') || p.startsWith('/eigene-inhalte'),
  },
  {
    id: 'ueben',
    label: 'Üben',
    path: '/ueben',
    icon: <ClipboardCheck className="w-5 h-5" />,
    matches: (p) => p.startsWith('/ueben'),
  },
  {
    id: 'fortschritt',
    label: 'Fortschritt',
    path: '/fortschritt',
    icon: <BarChart3 className="w-5 h-5" />,
    matches: (p) => p.startsWith('/fortschritt'),
  },
];

export function Layout({
  pathname,
  children,
}: {
  pathname: string;
  children: React.ReactNode;
}) {
  const { isOnline, swReady, swNeedRefresh } = useApp();

  const statusPill = !isOnline ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 px-2.5 py-1 text-xs font-medium">
      <WifiOff className="w-3.5 h-3.5" />
      Offline-Modus
    </span>
  ) : swReady ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 text-xs font-medium">
      <CheckCircle2 className="w-3.5 h-3.5" />
      Offline bereit
    </span>
  ) : null;

  return (
    <div className="min-h-dvh flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 px-5 py-5 border-b border-slate-100 dark:border-slate-800 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 dark:bg-amber-500/15 text-amber-400 shadow-sm ring-1 ring-sky-400/40">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <div className="font-bold tracking-tight text-base leading-tight">VoltWissen</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Elektrotechnik offline</div>
          </div>
        </button>

        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = item.matches(pathname);
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => navigate('/eigene-inhalte')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                pathname === '/eigene-inhalte'
                  ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <PlusCircle className="w-5 h-5" />
              Eigene Inhalte
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          {statusPill}
          {swNeedRefresh && (
            <button
              onClick={() => window.location.reload()}
              className="w-full rounded-lg bg-sky-600 text-white text-xs font-medium py-1.5 px-3 hover:bg-sky-500 transition-colors cursor-pointer"
            >
              Update verfügbar – Neu laden
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0">
        {/* Mobile Sticky Header */}
        <header className="md:hidden sticky top-0 z-20 pt-safe border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
          <div className="flex items-center justify-between h-14 px-4 gap-2">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 cursor-pointer"
              aria-label="Zur Startseite"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-amber-400 ring-1 ring-sky-400/40">
                <Zap className="w-4 h-4" />
              </span>
              <span className="font-bold tracking-tight text-base">VoltWissen</span>
            </button>

            <div className="flex items-center gap-2">
              {statusPill}
              <button
                onClick={() => navigate('/wissen?focus=search')}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Im Wissen suchen"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
          {swNeedRefresh && (
            <div className="px-4 pb-2">
              <button
                onClick={() => window.location.reload()}
                className="w-full rounded-lg bg-sky-600 text-white text-xs font-medium py-1.5 px-3"
              >
                Neue App-Version bereit – zum Aktualisieren tippen
              </button>
            </div>
          )}
        </header>

        {/* Page Container */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-5 pb-28 md:px-8 md:py-8">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav
          className="md:hidden fixed bottom-0 inset-x-0 z-30 pb-safe border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md"
          aria-label="Hauptnavigation"
        >
          <div className="grid grid-cols-4 h-16">
            {NAV_ITEMS.map((item) => {
              const active = item.matches(pathname);
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
