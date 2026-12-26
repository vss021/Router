import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router';
import { site } from '../../config/site';
import { ExternalLink } from '../ui/ExternalLink';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/github', label: 'GitHub' },
];

// NavLink sets aria-current="page" itself. The underline means colour isn't the only cue.
const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center rounded px-2 font-medium underline-offset-8 transition-colors duration-150 hover:text-accent-text ${
    isActive ? 'text-accent-text underline decoration-2' : ''
  }`;

const sourceClass =
  'min-h-11 items-center justify-center rounded-lg bg-accent px-4 font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-2.5 sm:px-6">
        <Logo />
        <div className="flex items-center gap-1 md:order-2 md:gap-3">
          <ThemeToggle />
          <ExternalLink href={site.sourceUrl} className={`hidden md:inline-flex ${sourceClass}`}>
            View source
          </ExternalLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="inline-flex size-11 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-surface md:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav id="site-nav" aria-label="Main" className={`w-full md:order-1 md:block md:w-auto ${open ? '' : 'hidden'}`}>
          <ul className="flex flex-col py-3 md:flex-row md:gap-4 md:py-0">
            {links.map(({ label, ...link }) => (
              <li key={link.to}>
                <NavLink {...link} className={linkClass} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="mt-3 md:hidden">
              <ExternalLink href={site.sourceUrl} className={`flex ${sourceClass}`}>
                View source
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
