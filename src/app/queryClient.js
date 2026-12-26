import { QueryClient } from '@tanstack/react-query';

const shouldRetry = (failures, error) => Boolean(error.retryable) && failures < 1;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Unauthenticated GitHub calls are scarce, so results are kept for a while.
        staleTime: 5 * 60_000,
        refetchOnWindowFocus: false,
        retry: shouldRetry,
      },
    },
  });
}
