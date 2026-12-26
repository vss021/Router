import { data } from 'react-router';
import { isUsername, sortFromSearch, usernameFromSearch } from './github.params';
import { reposQuery, userQuery } from './github.queries';

// Not awaited: the page opens at once and shows its own loading and error states.
function prefetch(queryClient, username, sort) {
  queryClient.prefetchQuery(userQuery(username));
  queryClient.prefetchQuery(reposQuery(username, sort));
}

export const searchLoader =
  (queryClient) =>
  ({ request }) => {
    const { search } = new URL(request.url);
    const username = usernameFromSearch(search);
    if (isUsername(username)) prefetch(queryClient, username, sortFromSearch(search));
    return null;
  };

export const profileLoader =
  (queryClient) =>
  ({ params, request }) => {
    if (!isUsername(params.userid)) throw data(null, { status: 404 });
    prefetch(queryClient, params.userid, sortFromSearch(new URL(request.url).search));
    return null;
  };
