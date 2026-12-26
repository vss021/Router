import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * A client-side navigation leaves focus on the old link and tells screen readers nothing. Moving
 * focus to the new page's heading does what a full page load would. The first load and changes to
 * the query string only (search, sorting) are left alone.
 */
export function useFocusOnNavigation() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const heading = document.querySelector('main h1');
    heading?.setAttribute('tabindex', '-1');
    // Scrolling is ScrollRestoration's job.
    (heading ?? document.getElementById('main'))?.focus({ preventScroll: true });
  }, [pathname]);
}
