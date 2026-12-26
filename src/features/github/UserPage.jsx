import { Link, useParams } from 'react-router';
import { GithubProfile } from './GithubProfile';

export function UserPage() {
  const { userid } = useParams();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="text-3xl font-bold break-words sm:text-4xl">User: {userid}</h1>
      <Link
        to={`/github?user=${encodeURIComponent(userid)}`}
        className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4"
      >
        Search for someone else
      </Link>
      <GithubProfile username={userid} />
    </div>
  );
}
