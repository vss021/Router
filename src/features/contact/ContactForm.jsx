import { useEffect, useRef } from 'react';
import { useFetcher } from 'react-router';
import { Button } from '../../components/ui/Button';
import { Field } from '../../components/ui/Field';
import { LIMITS } from './contact.validation';

const headingClass = 'text-2xl font-bold';

export function ContactForm({ channel, onReset }) {
  const fetcher = useFetcher();
  const formRef = useRef(null);
  const resultRef = useRef(null);
  const result = fetcher.data;
  const pending = fetcher.state !== 'idle';
  const errors = result?.status === 'invalid' ? result.errors : {};
  const opensDraft = channel.type === 'email';

  useEffect(() => {
    if (!result) return;
    if (result.status === 'invalid') formRef.current?.querySelector('[aria-invalid]')?.focus();
    else resultRef.current?.focus();
    if (result.status === 'draft') window.location.assign(result.href);
  }, [result]);

  if (result?.status === 'sent') {
    return (
      <div>
        <h2 ref={resultRef} tabIndex={-1} className={headingClass}>
          Message sent
        </h2>
        <p className="mt-3 text-muted">Thanks for writing. The reply will go to the email address you gave.</p>
        <Button variant="secondary" className="mt-6" onClick={onReset}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <fetcher.Form ref={formRef} method="post" noValidate className="space-y-5">
      <h2 className={headingClass}>Write a message</h2>
      <Field id="name" name="name" label="Full name" autoComplete="name" maxLength={LIMITS.name} error={errors.name} />
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        maxLength={LIMITS.email}
        error={errors.email}
      />
      <Field
        id="tel"
        name="tel"
        type="tel"
        label="Phone number"
        optional
        autoComplete="tel"
        maxLength={LIMITS.tel}
        error={errors.tel}
      />
      <Field
        id="message"
        name="message"
        label="Message"
        as="textarea"
        rows={5}
        maxLength={LIMITS.message}
        error={errors.message}
      />

      {result?.status === 'failed' && !pending && (
        <p ref={resultRef} tabIndex={-1} role="alert" className="rounded-lg border border-danger p-4 font-medium text-danger">
          Your message wasn’t sent. What you wrote is still here, so check your connection and try again.
        </p>
      )}
      {result?.status === 'draft' && !pending && (
        <p ref={resultRef} tabIndex={-1} role="status" className="rounded-lg border border-control p-4">
          Your email app should open with a draft. Nothing is sent until you send it from there.{' '}
          <a href={result.href} className="font-semibold text-accent-text underline underline-offset-4">
            Open the draft again
          </a>
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? 'Sending…' : opensDraft ? 'Open email draft' : 'Send message'}
      </Button>
    </fetcher.Form>
  );
}
