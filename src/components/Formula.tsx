import katex from 'katex';
import { useMemo } from 'react';

interface FormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function Formula({ latex, displayMode = false, className = '' }: FormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return '';
    }
  }, [latex, displayMode]);

  if (!html) {
    return <code className={`font-mono text-sm ${className}`}>{latex}</code>;
  }

  return (
    <span
      className={displayMode ? `block overflow-x-auto max-w-full ${className}` : className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
