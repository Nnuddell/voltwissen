import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { useHashRoute } from './lib/router';
import { ArticlePage } from './pages/ArticlePage';
import { CategoryPage } from './pages/CategoryPage';
import { CustomContentPage } from './pages/CustomContentPage';
import { DashboardPage } from './pages/DashboardPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { PracticeHubPage } from './pages/PracticeHubPage';
import { PracticeSessionPage } from './pages/PracticeSessionPage';
import { ProgressSettingsPage } from './pages/ProgressSettingsPage';
import { SymbolsPage } from './pages/SymbolsPage';

function RouterOutlet() {
  const { pathname, query } = useHashRoute();

  let page: React.ReactNode;
  if (pathname === '/' || pathname === '') {
    page = <DashboardPage />;
  } else if (pathname === '/wissen') {
    page = <KnowledgePage initialFocusSearch={query.get('focus') === 'search'} />;
  } else if (pathname === '/wissen/zeichen') {
    page = <SymbolsPage query={query} />;
  } else if (pathname.startsWith('/wissen/kategorie/')) {
    const id = decodeURIComponent(pathname.replace('/wissen/kategorie/', ''));
    page = <CategoryPage categoryId={id} />;
  } else if (pathname.startsWith('/wissen/artikel/')) {
    const id = decodeURIComponent(pathname.replace('/wissen/artikel/', ''));
    page = <ArticlePage articleId={id} />;
  } else if (pathname === '/ueben') {
    page = <PracticeHubPage />;
  } else if (pathname === '/ueben/session') {
    page = <PracticeSessionPage query={query} />;
  } else if (pathname === '/fortschritt') {
    page = <ProgressSettingsPage />;
  } else if (pathname === '/eigene-inhalte') {
    page = <CustomContentPage />;
  } else {
    page = <DashboardPage />;
  }

  return <Layout pathname={pathname}>{page}</Layout>;
}

export default function App() {
  return (
    <AppProvider>
      <RouterOutlet />
    </AppProvider>
  );
}
