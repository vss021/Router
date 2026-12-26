import { act, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { toWebsiteUrl } from '../src/features/github/github.format';
import { githubUser, json, mockGithub, renderApp, repo } from './utils';

const named = (url) => decodeURIComponent(url.pathname.split('/')[2]);
const echoUser = (url) => json(githubUser({ login: named(url), name: named(url) }));

describe('GitHub page', () => {
  it('shows the site owner by default', async () => {
    const fetchMock = mockGithub({ user: echoUser });
    renderApp('/github');
    expect(await screen.findByRole('heading', { level: 2, name: 'vss021' })).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.github.com/users/vss021');
  });

  it('shows profile details and top repositories, requesting each once', async () => {
    const fetchMock = mockGithub();
    renderApp('/github?user=octocat');
    expect(await screen.findByRole('heading', { name: 'The Octocat' })).toBeInTheDocument();
    expect(screen.getByText('12.3K')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^github\.blog/ })).toHaveAttribute('href', 'https://github.blog/');
    expect(await screen.findByRole('link', { name: /^hello/ })).toHaveAttribute('href', 'https://github.com/octocat/hello');
    expect(screen.getByRole('link', { name: 'Link to this profile' })).toHaveAttribute('href', '/user/octocat');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('puts the searched username in the URL and follows the back button', async () => {
    mockGithub({ user: echoUser });
    const { user, router } = renderApp('/github?user=octocat');
    await screen.findByRole('heading', { level: 2, name: 'octocat' });
    const input = screen.getByLabelText('GitHub username');
    await user.clear(input);
    await user.type(input, ' @torvalds {Enter}');
    expect(await screen.findByRole('heading', { level: 2, name: 'torvalds' })).toBeInTheDocument();
    expect(new URLSearchParams(router.state.location.search).get('user')).toBe('torvalds');
    expect(input).toHaveValue('torvalds');
    expect(input).toHaveFocus();
    expect(document.title).toContain('torvalds');

    await act(() => router.navigate(-1));
    expect(await screen.findByRole('heading', { level: 2, name: 'octocat' })).toBeInTheDocument();
    expect(input).toHaveValue('octocat');
  });

  it.each([
    ['../orgs/x', /only letters/],
    [' ', /Enter a GitHub username/],
  ])('rejects the username "%s" without a request', async (text, message) => {
    const fetchMock = mockGithub();
    const { user } = renderApp('/github?user=octocat');
    await screen.findByRole('link', { name: /^hello/ });
    fetchMock.mockClear();
    const input = screen.getByLabelText('GitHub username');
    await user.clear(input);
    await user.type(input, `${text}{Enter}`);
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription(message);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not request an invalid username from the URL', async () => {
    const fetchMock = mockGithub();
    renderApp('/github?user=a/b');
    expect(await screen.findByLabelText('GitHub username')).toBeInvalid();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('keeps the sort order in the URL and ignores unknown values', async () => {
    const fetchMock = mockGithub({ repos: (url) => json({ items: [repo(`by-${url.searchParams.get('sort')}`)] }) });
    const { user, router } = renderApp('/github?user=octocat&sort=evil');
    expect(await screen.findByRole('link', { name: /^by-stars/ })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Recently updated' }));
    expect(await screen.findByRole('link', { name: /^by-updated/ })).toBeInTheDocument();
    expect(router.state.location.search).toBe('?user=octocat&sort=updated');
    expect(screen.getByRole('link', { name: 'Recently updated' })).toHaveAttribute('aria-current', 'true');
    expect(fetchMock).toHaveBeenCalledTimes(3); // the profile is not fetched again
  });

  it('says so when a user has no repositories', async () => {
    mockGithub({ repos: () => json({ items: [] }) });
    renderApp('/github?user=octocat');
    expect(await screen.findByText(/has no public repositories/)).toBeInTheDocument();
  });

  it('explains an unknown user and offers no pointless retry', async () => {
    mockGithub({ user: () => json({}, { status: 404 }) });
    renderApp('/github?user=ghosty');
    expect(await screen.findByRole('alert')).toHaveTextContent('No GitHub user called “ghosty”');
    expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
  });

  it('explains the rate limit with its reset time', async () => {
    const reset = new Date();
    reset.setHours(reset.getHours() + 1, 7, 0, 0);
    const headers = { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': String(reset / 1000) };
    mockGithub({ user: () => json({}, { status: 403, headers }) });
    renderApp('/github?user=octocat');
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('request limit is used up');
    expect(alert).toHaveTextContent(/try again after \d{1,2}:07/);
  });

  it('keeps the profile when only the repository list is rate limited', async () => {
    mockGithub({ repos: () => json({}, { status: 429, headers: { 'retry-after': '60' } }) });
    renderApp('/github?user=octocat');
    expect(await screen.findByRole('alert')).toHaveTextContent('request limit is used up');
    expect(screen.getByRole('heading', { name: 'The Octocat' })).toBeInTheDocument();
  });

  it('recovers from a network failure with Try again', async () => {
    let online = false;
    mockGithub({
      user: () => {
        if (!online) throw new TypeError('Failed to fetch');
        return json(githubUser());
      },
    });
    const { user } = renderApp('/github?user=octocat');
    const retry = await screen.findByRole('button', { name: 'Try again' });
    expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t reach GitHub');
    await waitFor(() => expect(retry).toBeEnabled());
    online = true;
    await user.click(retry);
    expect(await screen.findByRole('heading', { name: 'The Octocat' })).toBeInTheDocument();
  });
});

describe('user page', () => {
  it('reads the username from the path', async () => {
    mockGithub({ user: echoUser });
    renderApp('/user/torvalds');
    expect(await screen.findByRole('heading', { level: 2, name: 'torvalds' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Search for someone else' })).toHaveAttribute('href', '/github?user=torvalds');
  });
});

describe('toWebsiteUrl', () => {
  it.each([
    ['example.com', 'https://example.com/'],
    ['http://example.com/a', 'http://example.com/a'],
    ['javascript:alert(1)', null],
    ['data:text/html,x', null],
    ['not a site', null],
    ['', null],
    [null, null],
  ])('%s -> %s', (input, expected) => expect(toWebsiteUrl(input)).toBe(expected));
});
