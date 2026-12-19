import {
  Activity,
  BookOpen,
  Cog,
  Cpu,
  Gauge,
  GitBranch,
  Home,
  Lightbulb,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import type { CategoryColor, CategoryIconName, Difficulty } from '../types/content';

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: CategoryIconName;
  className?: string;
}) {
  switch (name) {
    case 'zap':
      return <Zap className={className} />;
    case 'git-branch':
      return <GitBranch className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'shield-check':
      return <ShieldCheck className={className} />;
    case 'gauge':
      return <Gauge className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'lightbulb':
      return <Lightbulb className={className} />;
    case 'cog':
      return <Cog className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'book-open':
    default:
      return <BookOpen className={className} />;
  }
}

export const CATEGORY_COLOR_CLASSES: Record<
  CategoryColor,
  { bg: string; text: string; bar: string; border: string; badge: string }
> = {
  amber: {
    bg: 'bg-amber-500/12 dark:bg-amber-400/15',
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500 dark:bg-amber-400',
    border: 'border-amber-200 dark:border-amber-800/60',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  },
  sky: {
    bg: 'bg-sky-500/12 dark:bg-sky-400/15',
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500 dark:bg-sky-400',
    border: 'border-sky-200 dark:border-sky-800/60',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
  },
  emerald: {
    bg: 'bg-emerald-500/12 dark:bg-emerald-400/15',
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500 dark:bg-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  },
  violet: {
    bg: 'bg-violet-500/12 dark:bg-violet-400/15',
    text: 'text-violet-600 dark:text-violet-400',
    bar: 'bg-violet-500 dark:bg-violet-400',
    border: 'border-violet-200 dark:border-violet-800/60',
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
  },
  rose: {
    bg: 'bg-rose-500/12 dark:bg-rose-400/15',
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500 dark:bg-rose-400',
    border: 'border-rose-200 dark:border-rose-800/60',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
  },
  cyan: {
    bg: 'bg-cyan-500/12 dark:bg-cyan-400/15',
    text: 'text-cyan-600 dark:text-cyan-400',
    bar: 'bg-cyan-500 dark:bg-cyan-400',
    border: 'border-cyan-200 dark:border-cyan-800/60',
    badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300',
  },
  indigo: {
    bg: 'bg-indigo-500/12 dark:bg-indigo-400/15',
    text: 'text-indigo-600 dark:text-indigo-400',
    bar: 'bg-indigo-500 dark:bg-indigo-400',
    border: 'border-indigo-200 dark:border-indigo-800/60',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  orange: {
    bg: 'bg-orange-500/12 dark:bg-orange-400/15',
    text: 'text-orange-600 dark:text-orange-400',
    bar: 'bg-orange-500 dark:bg-orange-400',
    border: 'border-orange-200 dark:border-orange-800/60',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
  },
  teal: {
    bg: 'bg-teal-500/12 dark:bg-teal-400/15',
    text: 'text-teal-600 dark:text-teal-400',
    bar: 'bg-teal-500 dark:bg-teal-400',
    border: 'border-teal-200 dark:border-teal-800/60',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300',
  },
  lime: {
    bg: 'bg-lime-500/12 dark:bg-lime-400/15',
    text: 'text-lime-700 dark:text-lime-400',
    bar: 'bg-lime-500 dark:bg-lime-400',
    border: 'border-lime-200 dark:border-lime-800/60',
    badge: 'bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300',
  },
  fuchsia: {
    bg: 'bg-fuchsia-500/12 dark:bg-fuchsia-400/15',
    text: 'text-fuchsia-600 dark:text-fuchsia-400',
    bar: 'bg-fuchsia-500 dark:bg-fuchsia-400',
    border: 'border-fuchsia-200 dark:border-fuchsia-800/60',
    badge: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300',
  },
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const map: Record<Difficulty, { label: string; cls: string }> = {
    basis: {
      label: 'Basis',
      cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
    },
    fortgeschritten: {
      label: 'Fortgeschritten',
      cls: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
    },
    pruefung: {
      label: 'Prüfung',
      cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    },
  };
  const item = map[difficulty];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${item.cls}`}>
      {item.label}
    </span>
  );
}
