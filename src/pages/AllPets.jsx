import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PetCard from '../components/pets/PetCard';
import { PetGridSkeleton } from '../components/common/Spinner';
import { EmptyState, ErrorState } from '../components/common/StateMessage';

const SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];

export default function AllPets() {
  useDocumentTitle('All Pets');
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get('search') || '';
  const urlSpecies = searchParams.get('species')
    ? searchParams.get('species').split(',').filter(Boolean)
    : [];
  const urlSort = searchParams.get('sort') || 'newest';

  const [searchInput, setSearchInput] = useState(urlSearch);

  // Sync local input if URL changes externally (e.g. Clear Filters)
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  // Debounce search input before updating URL query string
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== urlSearch) {
        const next = new URLSearchParams(searchParams);
        if (searchInput.trim()) {
          next.set('search', searchInput.trim());
        } else {
          next.delete('search');
        }
        setSearchParams(next, { replace: true });
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput, urlSearch, searchParams, setSearchParams]);

  const toggleSpecies = (species) => {
    const nextSpecies = urlSpecies.includes(species)
      ? urlSpecies.filter((s) => s !== species)
      : [...urlSpecies, species];

    const next = new URLSearchParams(searchParams);
    if (nextSpecies.length > 0) {
      next.set('species', nextSpecies.join(','));
    } else {
      next.delete('species');
    }
    setSearchParams(next);
  };

  const handleSortChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'newest') {
      next.set('sort', value);
    } else {
      next.delete('sort');
    }
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const {
    data: pets = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['pets', urlSearch, urlSpecies.join(','), urlSort],
    queryFn: async () => {
      const res = await axiosClient.get('/pets', {
        params: {
          search: urlSearch || undefined,
          species: urlSpecies.length > 0 ? urlSpecies.join(',') : undefined,
          sort: urlSort,
        },
      });
      return res.data.pets;
    },
  });

  const { data: wishlistPets = [] } = useQuery({
    queryKey: ['wishlist'],
    enabled: Boolean(user),
    queryFn: async () => {
      const res = await axiosClient.get('/wishlist');
      return res.data.pets;
    },
  });

  const wishlistIds = new Set(wishlistPets.map((p) => p._id));

  const wishlistMutation = useMutation({
    mutationFn: async ({ petId, isWishlisted }) => {
      if (isWishlisted) {
        await axiosClient.delete(`/wishlist/${petId}`);
      } else {
        await axiosClient.post('/wishlist', { petId });
      }
    },
    onSuccess: (_, { isWishlisted }) => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    onError: () => {
      toast.error('Could not update wishlist');
    },
  });

  const hasActiveFilters = Boolean(urlSearch || urlSpecies.length > 0 || urlSort !== 'newest');

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 dark:text-white">All Pets</h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Search by pet name, filter by species, and sort to find your match
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 space-y-4 rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900 sm:p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <label htmlFor="pet-search" className="sr-only">
              Search pets by name
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              id="pet-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search pets by name..."
              className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
            />
          </div>

          <div>
            <label htmlFor="pet-sort" className="sr-only">
              Sort pets
            </label>
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <select
                id="pet-sort"
                value={urlSort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              >
                <option value="newest">Newest First</option>
                <option value="fee_asc">Adoption Fee: Low to High</option>
                <option value="fee_desc">Adoption Fee: High to Low</option>
                <option value="age_asc">Age: Youngest First</option>
                <option value="age_desc">Age: Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by species">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Species:
            </span>
            {SPECIES_OPTIONS.map((species) => {
              const active = urlSpecies.includes(species);
              return (
                <button
                  key={species}
                  type="button"
                  onClick={() => toggleSpecies(species)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-teal-600 text-white'
                      : 'border border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                  }`}
                >
                  {species}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <PetGridSkeleton count={6} />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : pets.length === 0 ? (
        <EmptyState
          title="No matching pets found"
          description="Try clearing your search or selecting different species filters."
          action={
            hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Reset Filters
              </button>
            )
          }
        />
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>
              Showing <strong className="text-stone-900 dark:text-stone-200">{pets.length}</strong>{' '}
              {pets.length === 1 ? 'pet' : 'pets'}
            </span>
            {isFetching && !isLoading && <span>Updating results...</span>}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <PetCard
                key={pet._id}
                pet={pet}
                showAdoptButton
                isWishlisted={wishlistIds.has(pet._id)}
                onToggleWishlist={(petId, wishlisted) =>
                  wishlistMutation.mutate({ petId, isWishlisted: wishlisted })
                }
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
