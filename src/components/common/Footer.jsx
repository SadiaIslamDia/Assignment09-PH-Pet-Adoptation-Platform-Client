import { Link } from 'react-router-dom';
import { Mail, MapPin, PawPrint, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2.5 font-bold text-stone-900 dark:text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
                <PawPrint className="h-5 w-5" />
              </span>
              <span className="text-lg">HappyTails</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Connecting loving families with rescued dogs, cats, birds, and small
              companions ready for a permanent home.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Contact Information
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-600 dark:text-stone-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>hello@happytails-adopt.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>+1 (555) 234-8910</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>42 Maplewood Ave, Portland, OR</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Connect With Us
            </h3>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-stone-200 px-3 py-1.5 text-stone-700 transition hover:border-teal-500 hover:text-teal-600 dark:border-stone-700 dark:text-stone-300 dark:hover:text-teal-400"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-stone-200 px-3 py-1.5 text-stone-700 transition hover:border-teal-500 hover:text-teal-600 dark:border-stone-700 dark:text-stone-300 dark:hover:text-teal-400"
              >
                Instagram
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-stone-200 px-3 py-1.5 text-stone-700 transition hover:border-teal-500 hover:text-teal-600 dark:border-stone-700 dark:text-stone-300 dark:hover:text-teal-400"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-center text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
          &copy; {new Date().getFullYear()} HappyTails Pet Adoption Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
