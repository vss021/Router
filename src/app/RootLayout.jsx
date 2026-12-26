import { Outlet, ScrollRestoration, useNavigation } from 'react-router';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { useDocumentTitle } from './useDocumentTitle';
import { useFocusOnNavigation } from './useFocusOnNavigation';

function skipToContent(event) {
  // Move focus without adding "#main" to the URL and the history.
  event.preventDefault();
  document.getElementById('main').focus();
}

export function RootLayout() {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== 'idle';
  useDocumentTitle();
  useFocusOnNavigation();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only rounded-lg bg-accent font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      {isNavigating && (
        <div role="progressbar" aria-label="Loading page" className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-accent" />
      )}
      <Header />
      <main id="main" tabIndex={-1} aria-busy={isNavigating} className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
