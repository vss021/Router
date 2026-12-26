import { useLocation, useSearchParams } from 'react-router';
import { GithubProfile } from './GithubProfile';
import { isUsername, sortFromSearch, usernameFromSearch } from './github.params';
import { UserSearch } from './UserSearch';

export function GithubPage() {
  const { search } = useLocation();
  const [, setSearchParams] = useSearchParams();
  const username = usernameFromSearch(search);

  function showUser(user) {
    setSearchParams({ user, sort: sortFromSearch(search) }, { preventScrollReset: true });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="text-3xl font-bold sm:text-4xl">GitHub profiles</h1>
      <p className="mt-3 text-lg text-muted">See anyone’s public profile and their top repositories.</p>
      <UserSearch username={username} onSearch={showUser} />
      {isUsername(username) && <GithubProfile username={username} linkToProfile />}
    </div>
  );
}
