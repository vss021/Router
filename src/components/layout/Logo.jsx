import { Link } from 'react-router';

export function Logo() {
  return (
    <Link to="/" className="inline-flex min-h-11 items-center text-2xl font-extrabold tracking-tight">
      router<span className="ml-1.5 text-accent-text">project</span>
    </Link>
  );
}
