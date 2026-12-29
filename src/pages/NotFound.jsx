import { Link } from 'react-router-dom';
import { ArrowLeft, PawPrint } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found');
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
        <PawPrint className="h-8 w-8" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-bold text-stone-900 dark:text-white sm:text-4xl">
        This page wandered off the trail
      </h1>
      <p className="mt-3 max-w-md text-sm text-stone-600 dark:text-stone-400">
        The page you are looking for does not exist or may have been moved. Let us take
        you back to HappyTails.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </section>
  );
}
