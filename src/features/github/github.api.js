const BASE_URL = 'https://api.github.com';
export const TOP_REPOS = 6;

/** `kind` is one of: not-found, rate-limit, network, unknown. */
export class GithubError extends Error {
  constructor(kind, { resetAt = null } = {}) {
    super(`GitHub request failed: ${kind}`);
    this.name = 'GithubError';
    this.kind = kind;
    this.resetAt = resetAt;
    this.retryable = kind === 'network' || kind === 'unknown';
  }
}

function toError(response) {
  const { status, headers } = response;
  if (status === 404) return new GithubError('not-found');

  const retryAfter = Number(headers.get('retry-after'));
  const isLimited = status === 429 || (status === 403 && (retryAfter || headers.get('x-ratelimit-remaining') === '0'));
  if (!isLimited) return new GithubError('unknown');

  const reset = Number(headers.get('x-ratelimit-reset')) * 1000;
  return new GithubError('rate-limit', { resetAt: retryAfter ? Date.now() + retryAfter * 1000 : reset || null });
}

async function get(path, signal) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { signal, headers: { Accept: 'application/vnd.github+json' } });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new GithubError('network');
  }
  if (!response.ok) throw toError(response);
  return response.json();
}

export const getUser = (username, signal) => get(`/users/${encodeURIComponent(username)}`, signal);

// The search endpoint can sort by stars; /users/:name/repos can't, and would need every page.
export function getTopRepos(username, sort, signal) {
  const query = new URLSearchParams({ q: `user:${username}`, sort, order: 'desc', per_page: TOP_REPOS });
  return get(`/search/repositories?${query}`, signal);
}
