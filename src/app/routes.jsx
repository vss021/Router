import { profileLoader, searchLoader } from '../features/github/github.loaders';
import { isUsername, usernameFromSearch } from '../features/github/github.params';
import { contactAction } from '../features/contact/contact.action';
import { NotFound } from './NotFound';
import { PageLoading } from './PageLoading';
import { RootLayout } from './RootLayout';
import { RouteError } from './RouteError';

/**
 * Pages are lazy chunks. Loaders are small and stay in the main bundle so that data and page code
 * are requested at the same time. `lazy` is the function form on purpose: with the object form, React
 * Router 7 drops a failed chunk download on routes without a loader and leaves the page blank.
 * `handle.title` is read by useDocumentTitle.
 */
export function createRoutes(queryClient) {
  return [
    {
      path: '/',
      Component: RootLayout,
      HydrateFallback: PageLoading,
      // Last resort: the layout itself failed.
      ErrorBoundary: RouteError,
      children: [
        {
          // Page errors land here, inside the layout, so the navigation keeps working.
          ErrorBoundary: RouteError,
          children: [
            {
              index: true,
              handle: { title: 'Home' },
              lazy: async () => ({ Component: (await import('../features/home/HomePage')).HomePage }),
            },
            {
              path: 'about',
              handle: { title: 'About' },
              lazy: async () => ({ Component: (await import('../features/about/AboutPage')).AboutPage }),
            },
            {
              path: 'contact',
              handle: { title: 'Contact' },
              action: contactAction,
              lazy: async () => ({ Component: (await import('../features/contact/ContactPage')).ContactPage }),
            },
            {
              path: 'github',
              handle: { title: ({ search }) => `${usernameFromSearch(search)} on GitHub` },
              loader: searchLoader(queryClient),
              lazy: async () => ({ Component: (await import('../features/github/GithubPage')).GithubPage }),
            },
            {
              path: 'user/:userid',
              handle: {
                title: ({ params }) => (isUsername(params.userid) ? `User ${params.userid}` : 'Page not found'),
              },
              loader: profileLoader(queryClient),
              lazy: async () => ({ Component: (await import('../features/github/UserPage')).UserPage }),
            },
            { path: '*', handle: { title: 'Page not found' }, Component: NotFound },
          ],
        },
      ],
    },
  ];
}
