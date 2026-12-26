import { site } from '../../config/site';

export const SORTS = { stars: 'Most stars', updated: 'Recently updated' };

// Letters, digits and hyphens; underscores appear in company-managed accounts.
const USERNAME = /^[a-z\d][a-z\d_-]{0,38}$/i;

export const isUsername = (value) => USERNAME.test(value ?? '');

export const normalizeUsername = (value) => value.trim().replace(/^@/, '');

/** `?user=` decides whose profile is shown; without it the page shows the site owner. */
export const usernameFromSearch = (search) =>
  normalizeUsername(new URLSearchParams(search).get('user') ?? '') || site.githubUser;

export function sortFromSearch(search) {
  const sort = new URLSearchParams(search).get('sort');
  return Object.hasOwn(SORTS, sort ?? '') ? sort : 'stars';
}
