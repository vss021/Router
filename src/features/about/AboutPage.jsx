import { ExternalLink } from '../../components/ui/ExternalLink';
import { site } from '../../config/site';

export function AboutPage() {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[5fr_7fr] md:py-24">
      <LayoutDiagram />
      <div className="max-w-xl">
        <h1 className="text-3xl leading-tight font-bold sm:text-4xl">A practice project for React Router</h1>
        <p className="mt-6 text-lg text-muted">
          This site began in 2023 as an exercise in client-side routing: a shared layout, a handful of pages, a URL
          parameter and a loader that reads from GitHub.
        </p>
        <p className="mt-4 text-lg text-muted">
          The header and footer belong to one parent route and stay in place while you move around. Only the outlet
          between them changes, and each page’s code is downloaded the first time you open it.
        </p>
        <ExternalLink
          href={site.sourceUrl}
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4"
        >
          Read the source on GitHub
        </ExternalLink>
      </div>
    </div>
  );
}

function LayoutDiagram() {
  return (
    <figure>
      <div aria-hidden="true" className="space-y-3 rounded-2xl bg-surface p-5 font-mono text-sm">
        <div className="rounded-lg border border-control px-4 py-3">Header</div>
        <div className="flex h-44 items-center justify-center rounded-lg bg-accent text-lg text-on-accent">
          &lt;Outlet /&gt;
        </div>
        <div className="rounded-lg border border-control px-4 py-3">Footer</div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        The layout route: the header and footer stay, and the page you open fills the outlet.
      </figcaption>
    </figure>
  );
}
