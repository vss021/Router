import { Button } from '../../components/ui/Button';

const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

function describe({ kind, resetAt }, username) {
  switch (kind) {
    case 'not-found':
      return { title: `No GitHub user called “${username}”`, text: 'Check the spelling and search again.' };
    case 'rate-limit':
      return {
        title: 'GitHub’s request limit is used up',
        text: `GitHub allows a limited number of lookups from one network. ${
          resetAt ? `You can try again after ${time.format(resetAt)}.` : 'Wait a few minutes, then try again.'
        }`,
      };
    case 'network':
      return { title: 'Couldn’t reach GitHub', text: 'Check your connection, then try again.' };
    default:
      return { title: 'GitHub didn’t answer properly', text: 'This is usually brief. Try again in a moment.' };
  }
}

export function GithubErrorState({ error, username, onRetry, isRetrying }) {
  const { title, text } = describe(error, username);
  return (
    <div role="alert" className="rounded-2xl border border-control p-6 sm:p-8">
      <h2 className="text-xl font-semibold break-words">{title}</h2>
      <p className="mt-2 text-muted">{text}</p>
      {error.kind !== 'not-found' && (
        <Button variant="secondary" className="mt-5" onClick={() => onRetry()} disabled={isRetrying}>
          {isRetrying ? 'Trying…' : 'Try again'}
        </Button>
      )}
    </div>
  );
}
