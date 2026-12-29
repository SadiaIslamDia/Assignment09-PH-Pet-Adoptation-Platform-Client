import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Eye, HeartOff } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { Spinner } from '../../components/common/Spinner';
import { EmptyState, ErrorState } from '../../components/common/StateMessage';
import PetImage from '../../components/common/PetImage';

export default function Wishlist() {
  useDocumentTitle('Wishlist');
  const queryClient = useQueryClient();

  const {
    data: pets = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const res = await axiosClient.get('/wishlist');
      return res.data.pets;
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (petId) => {
      await axiosClient.delete(`/wishlist/${petId}`);
    },
    onSuccess: () => {
      toast.success('Removed from wishlist');
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: () => {
      toast.error('Failed to remove from wishlist');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          Wishlist
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Pets you saved while browsing HappyTails
        </p>
      </div>

      {isLoading ? (
        <div className="py-12">
          <Spinner label="Loading your wishlist..." />
        </div>
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : pets.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Tap the heart icon on any pet card to save them here for later."
          action={
            <Link
              to="/pets"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Explore Pets
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {pets.map((pet) => (
            <article
              key={pet._id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="relative aspect-[4/3] bg-stone-100 dark:bg-stone-800">
                <PetImage
                  src={pet.imageUrl}
                  alt={pet.name}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    pet.status === 'available'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-800/85 text-stone-100'
                  }`}
                >
                  {pet.status === 'available' ? 'Available' : 'Adopted'}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                      {pet.name}
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {pet.species} &middot; {pet.breed}
                    </p>
                  </div>
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    ${pet.adoptionFee}
                  </span>
                </div>

                <div className="mt-auto flex gap-2 pt-5">
                  <Link
                    to={`/pets/${pet._id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
                  </Link>
                  <button
                    type="button"
                    disabled={removeMutation.isPending}
                    onClick={() => removeMutation.mutate(pet._id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-60 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <HeartOff className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
