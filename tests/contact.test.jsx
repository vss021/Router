import { screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getContactChannel } from '../src/config/site';
import { buildDraftUrl } from '../src/features/contact/contact.api';
import { json, renderApp } from './utils';

const ENDPOINT = 'https://forms.example.com/f/abc';

async function openForm() {
  const { user } = renderApp('/contact');
  await screen.findByRole('heading', { level: 1 });
  return user;
}

async function fillIn(user) {
  await user.type(screen.getByLabelText('Full name'), ' Asha Rai ');
  await user.type(screen.getByLabelText('Email'), 'asha@example.com');
  await user.type(screen.getByLabelText('Message'), 'Hello there');
}

describe('contact page with a form endpoint', () => {
  beforeEach(() => vi.stubEnv('VITE_CONTACT_ENDPOINT', ENDPOINT));

  it('shows field errors, focuses the first one and sends nothing', async () => {
    const user = await openForm();
    await user.type(screen.getByLabelText('Email'), 'asha@');
    await user.type(screen.getByLabelText(/Phone number/), 'call me');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    const name = screen.getByLabelText('Full name');
    await waitFor(() => expect(name).toHaveFocus());
    expect(name).toHaveAccessibleDescription('Enter your name.');
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(/name@example\.com/);
    expect(screen.getByLabelText(/Phone number/)).toBeInvalid();
    expect(screen.getByLabelText('Message')).toBeInvalid();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('is pending until the endpoint confirms, then reports success', async () => {
    let respond;
    fetch.mockImplementation(() => new Promise((resolve) => (respond = resolve)));
    const user = await openForm();
    await fillIn(user);
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    expect(await screen.findByRole('button', { name: 'Sending…' })).toBeDisabled();
    expect(screen.queryByText('Message sent')).not.toBeInTheDocument();

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    expect(JSON.parse(init.body)).toEqual({ name: 'Asha Rai', email: 'asha@example.com', tel: '', message: 'Hello there' });

    respond(json({ ok: true }));
    const done = await screen.findByRole('heading', { name: 'Message sent' });
    await waitFor(() => expect(done).toHaveFocus());

    await user.click(screen.getByRole('button', { name: 'Send another message' }));
    expect(screen.getByLabelText('Message')).toHaveValue('');
  });

  it.each([
    ['a server error', () => Promise.resolve(json({}, { status: 500 }))],
    ['a network failure', () => Promise.reject(new TypeError('Failed to fetch'))],
  ])('never claims success after %s and keeps the text', async (_, reply) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    fetch.mockImplementation(reply);
    const user = await openForm();
    await fillIn(user);
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('wasn’t sent');
    expect(screen.queryByText('Message sent')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveValue('Hello there');
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled();
  });
});

describe('contact page without an endpoint', () => {
  it('opens an email draft and says nothing was sent yet', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}); // jsdom can't navigate to mailto:
    vi.stubEnv('VITE_CONTACT_EMAIL', 'owner@example.com');
    const user = await openForm();
    await fillIn(user);
    await user.click(screen.getByRole('button', { name: 'Open email draft' }));
    expect(await screen.findByText(/Nothing is sent until you send it/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open the draft again' }).href).toMatch(/^mailto:owner@example\.com\?subject=/);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('shows no form when nothing is configured', async () => {
    await openForm();
    expect(screen.getByRole('heading', { name: 'The message form is off' })).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });
});

describe('getContactChannel', () => {
  it('prefers the endpoint and ignores malformed values', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const email = 'a@b.co';
    expect(getContactChannel({ VITE_CONTACT_ENDPOINT: ENDPOINT, VITE_CONTACT_EMAIL: email }).type).toBe('endpoint');
    expect(getContactChannel({ VITE_CONTACT_ENDPOINT: 'http://x.co', VITE_CONTACT_EMAIL: email }).type).toBe('email');
    expect(getContactChannel({ VITE_CONTACT_EMAIL: 'a@b.co?bcc=x@y.co' }).type).toBe('none');
    expect(getContactChannel({}).type).toBe('none');
  });
});

describe('buildDraftUrl', () => {
  it('escapes user text so it cannot add mail headers', () => {
    const url = new URL(buildDraftUrl('o@x.co', { name: 'A&bcc=evil@x.co', email: 'a@b.co', tel: '', message: 'Hi\nyou' }));
    expect([...url.searchParams.keys()]).toEqual(['subject', 'body']);
    expect(url.searchParams.get('body')).toBe('Hi\r\nyou\r\n\r\nA&bcc=evil@x.co\r\na@b.co');
  });
});
