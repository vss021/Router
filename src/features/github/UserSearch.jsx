import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Field } from '../../components/ui/Field';
import { isUsername, normalizeUsername } from './github.params';

const INVALID = 'Usernames use only letters, numbers and hyphens, up to 39 characters.';

export function UserSearch({ username, onSearch }) {
  const [draft, setDraft] = useState(username);
  const [error, setError] = useState(isUsername(username) ? null : INVALID);
  const [shown, setShown] = useState(username);

  // The address changed (search, back button, a link): show its username. Done during render rather
  // than by remounting with a key, which would drop keyboard focus from the form.
  if (shown !== username) {
    setShown(username);
    setDraft(username);
    setError(isUsername(username) ? null : INVALID);
  }

  function submit(event) {
    event.preventDefault();
    const next = normalizeUsername(draft);
    if (isUsername(next)) {
      setError(null);
      setDraft(next);
      onSearch(next);
      return;
    }
    setError(next ? INVALID : 'Enter a GitHub username.');
    event.currentTarget.elements.user.focus();
  }

  return (
    <form role="search" onSubmit={submit} noValidate className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <Field
          id="github-user"
          name="user"
          label="GitHub username"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          error={error}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </div>
      <Button type="submit" className="min-h-12 sm:mt-[1.875rem]">
        <Search aria-hidden="true" size={18} />
        Search
      </Button>
    </form>
  );
}
