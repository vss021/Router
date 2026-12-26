import { ButtonLink } from '../../components/ui/Button';
import { site } from '../../config/site';
import { RouteMap } from './RouteMap';

const urlParts = [
  { text: '/github', name: 'Path', job: 'picks the page' },
  { text: '?user=vss021', name: 'Search', job: 'says whose profile' },
  { text: '&sort=updated', name: 'Sort', job: 'orders the repositories' },
];

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="grid items-center gap-12 py-14 md:grid-cols-2 md:py-24">
        <div className="md:order-2 md:text-right">
          <h1 className="text-4xl leading-tight font-bold sm:text-5xl">Every page here has an address</h1>
          <p className="mt-5 text-lg text-muted md:ml-auto md:max-w-md">
            A small React site for practising routing: links you can share, a back button that works, and pages that load
            only when you visit them.
          </p>
          <ButtonLink to={`/github?user=${site.githubUser}`} className="mt-8">
            Look up a GitHub user
          </ButtonLink>
        </div>
        <RouteMap />
      </section>

      <section aria-labelledby="url-heading" className="border-t border-border py-14 md:py-20">
        <h2 id="url-heading" className="text-2xl font-semibold sm:text-4xl md:text-center">
          The address holds the state
        </h2>
        <dl className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3 sm:gap-0">
          {urlParts.map(({ text, name, job }) => (
            <div key={text} className="border-t-2 border-accent-text pt-3 sm:pr-4">
              <dt>
                <code className="font-mono text-lg">{text}</code>
              </dt>
              <dd className="mt-1 text-muted">
                <span className="font-semibold text-foreground">{name}</span> {job}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
