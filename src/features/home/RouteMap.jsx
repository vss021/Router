import { Link } from 'react-router';
import { site } from '../../config/site';

const routes = [
  { pattern: '/about', to: '/about', note: 'About this site' },
  { pattern: '/contact', to: '/contact', note: 'Send a message' },
  { pattern: '/github?user=', to: `/github?user=${site.githubUser}`, note: 'Search GitHub profiles' },
  { pattern: '/user/:userid', to: `/user/${site.githubUser}`, note: 'One profile, by path' },
  { pattern: '*', to: '/no-such-page', note: 'Anything else: not found' },
];

/** The site's own route tree, drawn as links. */
export function RouteMap() {
  return (
    <nav aria-labelledby="route-map-title" className="rounded-2xl bg-surface p-5 sm:p-8">
      <h2 id="route-map-title" className="text-xl font-semibold">
        Route map
      </h2>
      <p className="mt-4 font-mono">
        / <span className="font-sans text-muted">You are here</span>
      </p>
      <ul className="ml-1">
        {routes.map(({ pattern, to, note }) => (
          <li
            key={pattern}
            className="relative border-l-2 border-control pl-7 before:absolute before:top-1/2 before:left-0 before:w-5 before:border-t-2 before:border-control last:border-transparent last:after:absolute last:after:top-0 last:after:-left-0.5 last:after:h-[calc(50%+2px)] last:after:border-l-2 last:after:border-control"
          >
            <Link to={to} className="group flex min-h-14 flex-col justify-center rounded py-1.5">
              <span className="font-mono font-medium text-accent-text underline-offset-4 group-hover:underline">
                {pattern}
              </span>
              <span className="text-sm text-muted">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
