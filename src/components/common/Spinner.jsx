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
