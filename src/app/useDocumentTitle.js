import { useEffect } from 'react';
import { useLocation, useMatches } from 'react-router';
import { site } from '../config/site';

/** Sets the tab title from the deepest matched route's `handle.title` (a string or a function). */
export function useDocumentTitle() {
  const { search } = useLocation();
  const match = useMatches().findLast(({ handle }) => handle?.title);
  const title = match?.handle.title;
  const text = typeof title === 'function' ? title({ params: match.params, search }) : title;

  useEffect(() => {
    document.title = text ? `${text} | ${site.name}` : site.name;
  }, [text]);
}
