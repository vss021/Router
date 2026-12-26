import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { vi } from 'vitest';
import { createQueryClient } from '../src/app/queryClient';
import { createRoutes } from '../src/app/routes';

/** Renders the real route tree at a path, with a fresh router and query cache. */
export function renderApp(path = '/') {
  const queryClient = createQueryClient();
  queryClient.setDefaultOptions({ queries: { ...queryClient.getDefaultOptions().queries, retry: false } });
  const router = createMemoryRouter(createRoutes(queryClient), { initialEntries: [path] });
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { router, user: userEvent.setup() };
}

export const json = (body, init) => Response.json(body, init);

export const githubUser = (overrides) => ({
  login: 'octocat',
  name: 'The Octocat',
  avatar_url: 'https://avatars.githubusercontent.com/u/583231',
  html_url: 'https://github.com/octocat',
  bio: 'Mascot',
  blog: 'github.blog',
  company: '@github',
  location: 'San Francisco',
  public_repos: 8,
  followers: 12345,
  following: 9,
  created_at: '2011-01-25T18:44:36Z',
  ...overrides,
});

export const repo = (name, overrides) => ({
  id: name,
  name,
  html_url: `https://github.com/octocat/${name}`,
  description: null,
  language: 'JavaScript',
  stargazers_count: 3,
  forks_count: 1,
  pushed_at: '2026-01-02T00:00:00Z',
  ...overrides,
});

/** Stubs the two GitHub endpoints. Each handler gets the URL and returns a Response or throws. */
export function mockGithub({ user = () => json(githubUser()), repos = () => json({ items: [repo('hello')] }) } = {}) {
  const fetchMock = vi.fn(async (input) => {
    const url = new URL(input);
    if (url.origin !== 'https://api.github.com') throw new Error(`Unexpected request: ${url}`);
    return url.pathname.startsWith('/users/') ? user(url) : repos(url);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
