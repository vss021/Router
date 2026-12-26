import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '../../components/ui/Skeleton';
import { userQuery } from './github.queries';
import { GithubErrorState } from './GithubErrorState';
import { ProfileCard } from './ProfileCard';
import { RepoList } from './RepoList';

export function GithubProfile({ username, linkToProfile = false }) {
  const { data: user, error, isFetching, refetch } = useQuery(userQuery(username));

  return (
    <div className="mt-10" aria-busy={isFetching}>
      <p role="status" className="sr-only">
        {user ? `Showing ${user.login} on GitHub` : error ? '' : `Loading ${username}`}
      </p>
      {user ? (
        <>
          <ProfileCard user={user} linkToProfile={linkToProfile} />
          <RepoList username={user.login} />
        </>
      ) : error ? (
        <GithubErrorState error={error} username={username} onRetry={refetch} isRetrying={isFetching} />
      ) : (
        <Skeleton className="h-80 rounded-2xl md:h-64" />
      )}
    </div>
  );
}
