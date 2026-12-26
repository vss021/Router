import { useState } from 'react';
import { ExternalLink } from '../../components/ui/ExternalLink';
import { getContactChannel, site } from '../../config/site';
import { ContactForm } from './ContactForm';

const linkClass = 'inline-flex min-h-11 items-center font-semibold text-accent-text underline underline-offset-4';

export function ContactPage() {
  const [channel] = useState(() => getContactChannel());
  const [formKey, setFormKey] = useState(0);
  const hasForm = channel.type !== 'none';

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-24">
      <div className="rounded-2xl bg-surface p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Get in touch</h1>
        <p className="mt-3 text-lg text-muted">
          {hasForm ? 'Fill in the form to start a conversation, or find me here:' : 'Find me here:'}
        </p>
        <ul className="mt-5">
          {channel.type === 'email' && (
            <li>
              <a href={`mailto:${channel.address}`} className={`${linkClass} break-all`}>
                {channel.address}
              </a>
            </li>
          )}
          <li>
            <ExternalLink href={site.githubUrl} className={linkClass}>
              {site.githubUser} on GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.linkedinUrl} className={linkClass}>
              {site.owner} on LinkedIn
            </ExternalLink>
          </li>
        </ul>
      </div>

      {hasForm ? (
        <ContactForm key={formKey} channel={channel} onReset={() => setFormKey((key) => key + 1)} />
      ) : (
        <div className="md:py-8">
          <h2 className="text-2xl font-bold">The message form is off</h2>
          <p className="mt-3 text-muted">
            This copy of the site has nowhere to deliver messages yet. Please use GitHub or LinkedIn instead.
          </p>
          {import.meta.env.DEV && (
            <p className="mt-3 text-sm text-muted">
              Developer note: set <code>VITE_CONTACT_ENDPOINT</code> or <code>VITE_CONTACT_EMAIL</code> in{' '}
              <code>.env</code> to turn it on.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
