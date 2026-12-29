import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import axiosClient from '../api/axiosClient';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PetCard from '../components/pets/PetCard';
import { PetGridSkeleton } from '../components/common/Spinner';
import { EmptyState, ErrorState } from '../components/common/StateMessage';
import {
  FaqSection,
  HowAdoptionWorksSection,
  PetCareTipsSection,
  SuccessStoriesSection,
  WhyAdoptSection,
} from '../components/home/HomeSections';

export default function Home() {
  useDocumentTitle('Home');
  const {
    data: featuredPets = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['featured-pets'],
    queryFn: async () => {
      const res = await axiosClient.get('/pets', { params: { limit: 6 } });
      return res.data.pets;
    },
  });

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-stone-200 bg-gradient-to-br from-teal-50 via-white to-amber-50 dark:border-stone-800 dark:from-stone-900 dark:via-stone-950 dark:to-stone-900">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              Verified Pet Adoption Portal
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 dark:text-white sm:text-5xl">
              Find a loyal companion waiting for a loving home
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-300">
              Browse rescued dogs, cats, birds, and rabbits with clear health and
              vaccination records. Submit an adoption request in minutes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/pets"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
              >
                Adopt Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/dashboard/add-pet"
                className="inline-flex items-center rounded-xl border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                List a Pet
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg dark:border-stone-800 dark:bg-stone-900"
          >
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
              alt="Two happy dogs running together outdoors"
              className="aspect-[16/10] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
              Featured Pets
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
              Meet companions recently listed for adoption
            </p>
          </div>
          <Link
            to="/pets"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:underline dark:text-teal-400"
          >
            View All Pets
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <PetGridSkeleton count={6} />
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : featuredPets.length === 0 ? (
          <EmptyState
            title="No pets listed yet"
            description="Check back soon or add the first pet listing from your dashboard."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPets.map((pet) => (
              <PetCard key={pet._id} pet={pet} />
            ))}
          </div>
        )}
      </section>

      <WhyAdoptSection />
      <SuccessStoriesSection />
      <PetCareTipsSection />
      <HowAdoptionWorksSection />
      <FaqSection />
    </div>
  );
}
