import { Skeleton } from '../components/ui/Skeleton';

export function PageLoading() {
  return (
    <div role="status" className="mx-auto max-w-6xl space-y-5 px-4 py-24 sm:px-6">
      <span className="sr-only">Loading page</span>
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-5 w-full max-w-xl" />
      <Skeleton className="h-5 w-1/2 max-w-md" />
    </div>
  );
}
