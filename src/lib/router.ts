import { useEffect, useState } from 'react';

export interface ParsedRoute {
  pathname: string;
  query: URLSearchParams;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') {
    return { pathname: '/', query: new URLSearchParams() };
  }
  const qIndex = raw.indexOf('?');
  const pathPart = qIndex === -1 ? raw : raw.slice(0, qIndex);
  const queryPart = qIndex === -1 ? '' : raw.slice(qIndex + 1);
  const pathname = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return {
    pathname: pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname,
    query: new URLSearchParams(queryPart),
  };
}

export function navigate(path: string): void {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const targetHash = `#${normalized}`;
  if (window.location.hash === targetHash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = targetHash;
  window.scrollTo({ top: 0 });
}

export function useHashRoute(): ParsedRoute {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}
