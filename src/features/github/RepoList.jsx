import { useQuery } from '@tanstack/react-query';
import { GitFork, Star } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { ExternalLink } from '../../components/ui/ExternalLink';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCount, formatDate } from './github.format';
import { SORTS, sortFromSearch } from './github.params';
import { reposQuery } from './github.queries';
import { GithubErrorState } from './GithubErrorState';

export function RepoList({ username }) {
  const { search } = useLocation();
  const sort = sortFromSearch(search);
  const { data, error, isFetching, isPlaceholderData, refetch } = useQuery(reposQuery(username, sort));
  const repos = data?.items;

  return (
    <section aria-labelledby="repos-heading" aria-busy={isFetching} className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="repos-heading" className="text-2xl font-bold">
          Top repositories
        </h2>
        <SortLinks search={search} sort={sort} />
      </div>

      <div className={`mt-5 transition-opacity duration-150 ${isPlaceholderData ? 'opacity-60' : ''}`}>
        {repos?.length > 0 && (
          <ul className="grid gap-x-10 md:grid-cols-2">
            {repos.map((repo) => (
              <Repo key={repo.id} repo={repo} />
            ))}
          </ul>
        )}
        {repos?.length === 0 && <p className="text-muted">{username} has no public repositories of their own yet.</p>}
        {!repos && error && (
          <GithubErrorState error={error} username={username} onRetry={refetch} isRetrying={isFetching} />
        )}
        {!repos && !error && <RepoSkeleton />}
      </div>
    </section>
  );
}

/** Links, not buttons: each order has its own address and works with the back button. */
function SortLinks({ search, sort }) {
  return (
    <nav aria-label="Sort repositories" className="flex gap-1 rounded-lg border border-control p-1">
      {Object.entries(SORTS).map(([value, label]) => {
        const params = new URLSearchParams(search);
        params.set('sort', value);
        const active = value === sort;
        return (
          <Link
            key={value}
            to={{ search: `?${params}` }}
            preventScrollReset
            aria-current={active ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold transition-colors duration-150 ${
              active ? 'bg-accent text-on-accent' : 'hover:bg-surface'
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function Repo({ repo }) {
  return (
    <li className="border-t border-border py-3">
      <h3>
        <ExternalLink
          href={repo.html_url}
          className="inline-flex min-h-11 max-w-full items-center text-lg font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          <span className="min-w-0 break-words">{repo.name}</span>
        </ExternalLink>
      </h3>
      {repo.description && <p className="line-clamp-2 break-words">{repo.description}</p>}
      <p className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        {repo.language && <span>{repo.language}</span>}
        <Count icon={Star} value={repo.stargazers_count} label="stars" />
        <Count icon={GitFork} value={repo.forks_count} label="forks" />
        <span>Updated {formatDate(repo.pushed_at)}</span>
      </p>
    </li>
  );
}

function Count({ icon: Icon, value, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon aria-hidden="true" size={14} />
      {formatCount(value)}
      <span className="sr-only"> {label}</span>
    </span>
  );
}

function RepoSkeleton() {
  return (
    <div role="status" className="grid gap-5 md:grid-cols-2">
      <span className="sr-only">Loading repositories</span>
      {[1, 2, 3, 4].map((item) => (
        <Skeleton key={item} className="h-24" />
      ))}
    </div>
  );
}
