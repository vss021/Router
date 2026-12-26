import { Building2, CalendarDays, Link as LinkIcon, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { ExternalLink } from '../../components/ui/ExternalLink';
import { formatCount, formatMonth, toWebsiteUrl } from './github.format';

const linkClass = 'font-semibold text-accent-text underline underline-offset-4';

export function ProfileCard({ user, linkToProfile }) {
  const website = toWebsiteUrl(user.blog);
  const stats = [
    ['Public repos', user.public_repos],
    ['Followers', user.followers],
    ['Following', user.following],
  ];

  return (
    <article className="grid gap-6 rounded-2xl bg-surface p-5 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8">
      <img src={user.avatar_url} alt="" width={160} height={160} className="size-28 rounded-xl bg-border sm:size-40" />
      <div className="min-w-0">
        <h2 className="text-2xl font-bold break-words sm:text-3xl">{user.name || user.login}</h2>
        <p className="text-muted">@{user.login}</p>
        {user.bio && <p className="mt-3 max-w-prose break-words">{user.bio}</p>}

        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          {stats.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-2xl font-bold tabular-nums">{formatCount(value)}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-muted">
          {user.company && <Detail icon={Building2}>{user.company}</Detail>}
          {user.location && <Detail icon={MapPin}>{user.location}</Detail>}
          {website && (
            <Detail icon={LinkIcon}>
              <ExternalLink href={website} className={`inline-block py-1 ${linkClass}`}>
                {new URL(website).hostname}
              </ExternalLink>
            </Detail>
          )}
          <Detail icon={CalendarDays}>Joined {formatMonth(user.created_at)}</Detail>
        </ul>

        <p className="mt-4 flex flex-wrap gap-x-6">
          <ExternalLink href={user.html_url} className={`inline-flex min-h-11 items-center ${linkClass}`}>
            Open on GitHub
          </ExternalLink>
          {linkToProfile && (
            <Link to={`/user/${user.login}`} className={`inline-flex min-h-11 items-center ${linkClass}`}>
              Link to this profile
            </Link>
          )}
        </p>
      </div>
    </article>
  );
}

function Detail({ icon: Icon, children }) {
  return (
    <li className="flex min-w-0 items-center gap-2 break-words">
      <Icon aria-hidden="true" size={16} className="shrink-0" />
      <span className="min-w-0">{children}</span>
    </li>
  );
}
