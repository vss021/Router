import { useEffect } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import { Button } from '../components/ui/Button';
import { NotFound } from './NotFound';

export function RouteError() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  useEffect(() => {
    if (!isNotFound) console.error(error);
  }, [error, isNotFound]);

  if (isNotFound) return <NotFound />;

  // Usually a page chunk that failed to download: offline, or removed by a newer deploy.
  return (
    <div role="alert" className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
      <h1 className="text-4xl font-bold sm:text-5xl">This page didn’t load</h1>
      <p className="mt-5 text-lg text-muted">
        Check your connection, then reload. If it keeps happening, the page itself has a problem.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={() => window.location.reload()}>Reload page</Button>
        {/* A plain link on purpose: a full load also recovers from a stale deploy. */}
        <a href="/" className="inline-flex min-h-11 items-center px-3 font-semibold text-accent-text underline underline-offset-4">
          Go to home
        </a>
      </div>
    </div>
  );
}
