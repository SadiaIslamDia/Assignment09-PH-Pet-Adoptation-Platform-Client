import { useState } from 'react';
import { PawPrint } from 'lucide-react';

/**
 * Renders a pet image with no-referrer policy (helps with imgbb/postimage)
 * and a clean fallback if the URL fails to load.
 */
export default function PetImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-stone-100 text-stone-400 dark:bg-stone-800 dark:text-stone-500 ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="h-8 w-8" />
        <span className="text-xs font-medium">Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
