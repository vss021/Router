import { queryOptions } from '@tanstack/react-query';
import { getTopRepos, getUser } from './github.api';

// GitHub usernames are case-insensitive, so "VSS021" and "vss021" share a cache entry.
const keyOf = (username) => ['github', username.toLowerCase()];

export const userQuery = (username) =>
  queryOptions({
    queryKey: [...keyOf(username), 'user'],
    queryFn: ({ signal }) => getUser(username, signal),
  });

export const reposQuery = (username, sort) =>
  queryOptions({
    queryKey: [...keyOf(username), 'repos', sort],
    queryFn: ({ signal }) => getTopRepos(username, sort, signal),
    // Keep the list on screen while it re-sorts, but never show another user's repositories.
    placeholderData: (previous, query) =>
      query?.queryKey[1] === username.toLowerCase() ? previous : undefined,
  });
