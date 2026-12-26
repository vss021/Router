import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { RouteError } from '../src/app/RouteError';
import { mockGithub, renderApp } from './utils';

const mainNav = () => screen.getByRole('navigation', { name: 'Main' });

describe('routing', () => {
  it.each([
    ['/', 'Every page here has an address', 'Home | Router Project'],
    ['/about', 'A practice project for React Router', 'About | Router Project'],
    ['/contact', 'Get in touch', 'Contact | Router Project'],
    ['/github?user=octocat', 'GitHub profiles', 'octocat on GitHub | Router Project'],
    ['/user/octocat', 'User: octocat', 'User octocat | Router Project'],
    ['/nope/deep', 'Page not found', 'Page not found | Router Project'],
    ['/user/not%20valid', 'Page not found', 'Page not found | Router Project'],
  ])('%s shows its page, title and one h1', async (path, heading, title) => {
    mockGithub();
    renderApp(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    await waitFor(() => expect(document.title).toBe(title));
    expect(mainNav()).toBeInTheDocument();
  });

  it('marks only the current page in the navigation', async () => {
    renderApp('/about');
    await screen.findByRole('heading', { level: 1 });
    const current = within(mainNav())
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page');
    expect(current.map((link) => link.textContent)).toEqual(['About']);
  });

  it('moves focus to the new heading after navigating, but not on first load', async () => {
    const { user } = renderApp('/');
    await screen.findByRole('heading', { level: 1 });
    expect(document.body).toHaveFocus();
    await user.click(within(mainNav()).getByRole('link', { name: 'About' }));
    const heading = await screen.findByRole('heading', { level: 1, name: /practice project/i });
    await waitFor(() => expect(heading).toHaveFocus());
  });

  it('skips to the content without touching the address', async () => {
    const { user, router } = renderApp('/about');
    await screen.findByRole('heading', { level: 1 });
    await user.tab();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('main')).toHaveFocus();
    expect(router.state.location.hash).toBe('');
  });

  it('has no dead links', async () => {
    renderApp('/');
    await screen.findByRole('heading', { level: 1 });
    for (const link of screen.getAllByRole('link')) {
      if (link.textContent === 'Skip to content') continue;
      expect(link.getAttribute('href')).toMatch(/^(https:\/\/|\/)[^#]*$/);
    }
  });

  it('offers a reload when a page fails to load', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const lazy = () => Promise.reject(new TypeError('Failed to fetch dynamically imported module'));
    const routes = [{ ErrorBoundary: RouteError, HydrateFallback: () => null, children: [{ path: '/', lazy }] }];
    render(<RouterProvider router={createMemoryRouter(routes)} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('This page didn’t load');
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument();
    expect(screen.queryByText(/dynamically imported/)).not.toBeInTheDocument();
  });
});

describe('header', () => {
  it('opens the mobile menu, closes it on Escape and on navigation', async () => {
    const { user } = renderApp('/');
    await screen.findByRole('heading', { level: 1 });
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();

    await user.click(toggle);
    await user.click(within(mainNav()).getByRole('link', { name: 'About' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('switches the theme and remembers it', async () => {
    renderApp('/');
    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Switch to dark theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('router-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });

  it('follows the system theme until the visitor chooses', async () => {
    let notify;
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: (_, listener) => (notify = listener),
      removeEventListener() {},
    }));
    renderApp('/');
    const user = userEvent.setup();
    await screen.findByRole('button', { name: 'Switch to dark theme' });
    act(() => notify({ matches: true }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    act(() => notify({ matches: true }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});
