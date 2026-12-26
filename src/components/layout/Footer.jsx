import { Link } from 'react-router';
import { site } from '../../config/site';
import { ExternalLink } from '../ui/ExternalLink';
import { Logo } from './Logo';

const linkClass = 'inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-foreground hover:underline';

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <Logo />
          </div>
          <div className="flex gap-16">
            <nav aria-labelledby="footer-pages">
              <h2 id="footer-pages" className="font-semibold">
                Resources
              </h2>
              <ul className="mt-2">
                <li>
                  <Link to="/" className={linkClass}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className={linkClass}>
                    About
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className="font-semibold">Follow us</h2>
              <ul className="mt-2">
                <li>
                  <ExternalLink href={site.githubUrl} className={linkClass}>
                    GitHub
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={site.linkedinUrl} className={linkClass}>
                    LinkedIn
                  </ExternalLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-sm text-muted">
          © 2023–{new Date().getFullYear()} {site.owner}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
