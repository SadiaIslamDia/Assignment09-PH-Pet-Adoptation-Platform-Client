import { Loader2 } from 'lucide-react';

export function Spinner({ size = 'md', label = 'Loading...' }) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2" role="status">
      <Loader2
        className={`${sizes[size] || sizes.md} animate-spin text-teal-600 dark:text-teal-400`}
        aria-hidden="true"
      />
      {label && <span className="text-sm text-stone-600 dark:text-stone-400">{label}</span>}
    </div>
  );
}

export function FullPageSpinner({ label = 'Loading HappyTails...' }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <Spinner size="lg" label={label} />
    </div>
  );
}

export function PetGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading pets">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-stone-200 dark:bg-stone-800" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-1/2 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
            <div className="h-9 w-full animate-pulse rounded-xl bg-stone-200 dark:bg-stone-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
