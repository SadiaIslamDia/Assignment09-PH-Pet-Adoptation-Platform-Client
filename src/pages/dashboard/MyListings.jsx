import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { Eye, Inbox, Pencil, PlusCircle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { Spinner } from '../../components/common/Spinner';
import { EmptyState, ErrorState } from '../../components/common/StateMessage';
import PetImage from '../../components/common/PetImage';
import EditPetModal from '../../components/pets/EditPetModal';
import ConfirmDeleteModal from '../../components/pets/ConfirmDeleteModal';
import RequestsModal from '../../components/pets/RequestsModal';

export default function MyListings() {
  useDocumentTitle('My Listings');
  const queryClient = useQueryClient();
  const [editingPet, setEditingPet] = useState(null);
  const [deletingPet, setDeletingPet] = useState(null);
  const [requestsPet, setRequestsPet] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['my-listings'],
    queryFn: async () => {
      const res = await axiosClient.get('/pets/mine');
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (petId) => {
      await axiosClient.delete(`/pets/${petId}`);
    },
    onSuccess: () => {
      toast.success('Pet listing deleted');
      setDeletingPet(null);
      queryClient.invalidateQueries({ queryKey: ['my-listings'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['featured-pets'] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to delete listing');
    },
  });

  const pets = data?.pets || [];
  const stats = data?.stats || { total: 0, available: 0, adopted: 0 };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
            My Listings
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Manage your pet listings and review incoming adoption requests
          </p>
        </div>
        <Link
          to="/dashboard/add-pet"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <PlusCircle className="h-4 w-4" />
          Add Pet
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Total Listings
          </p>
          <p className="mt-2 text-3xl font-bold text-stone-900 dark:text-white">
            {stats.total}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Available
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.available}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Adopted
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-600 dark:text-amber-400">
            {stats.adopted}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="py-12">
          <Spinner label="Loading your listings..." />
        </div>
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : pets.length === 0 ? (
        <EmptyState
          title="No pet listings yet"
          description="Add a pet to start receiving adoption requests from families."
          action={
            <Link
              to="/dashboard/add-pet"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Add Your First Pet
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

                <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setRequestsPet(pet)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                  >
                    <Inbox className="h-3.5 w-3.5" />
                    Requests
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPet(pet)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <Link
                    to={`/pets/${pet._id}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeletingPet(pet)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AnimatePresence>
        {editingPet && (
          <EditPetModal pet={editingPet} onClose={() => setEditingPet(null)} />
        )}
        {requestsPet && (
          <RequestsModal pet={requestsPet} onClose={() => setRequestsPet(null)} />
        )}
        {deletingPet && (
          <ConfirmDeleteModal
            title={`Delete ${deletingPet.name}?`}
            message="This will permanently remove the pet listing and all adoption requests associated with it."
            isDeleting={deleteMutation.isPending}
            onConfirm={() => deleteMutation.mutate(deletingPet._id)}
            onCancel={() => setDeletingPet(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
