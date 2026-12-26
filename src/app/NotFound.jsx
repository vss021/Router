import { useLocation } from 'react-router';
import { ButtonLink } from '../components/ui/Button';

export function NotFound() {
  const { pathname } = useLocation();
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
      <h1 className="text-4xl font-bold sm:text-5xl">Page not found</h1>
      <p className="mt-5 text-lg text-muted">
        No page matches <code className="font-mono break-all text-foreground">{pathname}</code>. Check the address, or
        start again from the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/">Go to home</ButtonLink>
        <ButtonLink to="/github" variant="secondary">
          Look up a GitHub user
        </ButtonLink>
      </div>
    </div>
  );
}
