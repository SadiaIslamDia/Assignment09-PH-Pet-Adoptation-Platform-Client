import { useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Heart,
  MapPin,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { FullPageSpinner } from '../components/common/Spinner';
import { ErrorState } from '../components/common/StateMessage';
import PetImage from '../components/common/PetImage';

export default function PetDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const today = new Date().toISOString().slice(0, 10);

  const {
    data: pet,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['pet', id],
    queryFn: async () => {
      const res = await axiosClient.get(`/pets/${id}`);
      return res.data.pet;
    },
  });

  useDocumentTitle(pet?.name || 'Pet Details');

  const { data: wishlistPets = [] } = useQuery({
    queryKey: ['wishlist'],
    enabled: Boolean(user),
    queryFn: async () => {
      const res = await axiosClient.get('/wishlist');
      return res.data.pets;
    },
  });

  const isWishlisted = wishlistPets.some((item) => item._id === id);

  const wishlistMutation = useMutation({
    mutationFn: async () => {
      if (isWishlisted) {
        await axiosClient.delete(`/wishlist/${id}`);
      } else {
        await axiosClient.post('/wishlist', { petId: id });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    onError: () => {
      toast.error('Could not update wishlist');
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const requestMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosClient.post('/requests', payload);
      return res.data.request;
    },
    onSuccess: () => {
      toast.success('Adoption request submitted');
      queryClient.invalidateQueries({ queryKey: ['my-requests'] });
      reset({ pickupDate: '', message: '' });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to submit request');
    },
  });

  if (isLoading) {
    return <FullPageSpinner label="Loading pet profile..." />;
  }

  if (isError || !pet) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <ErrorState
          title="Could not load pet details"
          description="This pet may have been removed or is temporarily unavailable."
          onRetry={refetch}
        />
      </div>
    );
  }

  const isOwner = user?.email?.toLowerCase() === pet.ownerEmail?.toLowerCase();
  const isAdopted = pet.status !== 'available';
  const formDisabled = isOwner || isAdopted || requestMutation.isPending;

  const onSubmit = (data) => {
    requestMutation.mutate({
      petId: pet._id,
      pickupDate: data.pickupDate,
      message: data.message,
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/pets"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:underline dark:text-teal-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Pets
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Pet Info */}
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
            <div className="relative aspect-[16/10] w-full bg-stone-100 dark:bg-stone-800">
              <PetImage
                src={pet.imageUrl}
                alt={pet.name}
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                  isAdopted
                    ? 'bg-stone-800/90 text-stone-100'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {isAdopted ? 'Adopted' : 'Available'}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-stone-900 dark:text-white">
                    {pet.name}
                  </h1>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                    {pet.species} &middot; {pet.breed}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-amber-100 px-3.5 py-1.5 text-base font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    ${pet.adoptionFee}
                  </span>
                  <button
                    type="button"
                    onClick={() => wishlistMutation.mutate()}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 px-3.5 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWishlisted ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                    {isWishlisted ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 rounded-2xl bg-stone-50 p-4 dark:bg-stone-800/60 sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">Age</p>
                  <p className="font-semibold text-stone-900 dark:text-white">
                    {pet.age} {pet.age === 1 ? 'year' : 'years'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">Gender</p>
                  <p className="font-semibold text-stone-900 dark:text-white">
                    {pet.gender}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">Location</p>
                  <p className="flex items-center gap-1 font-semibold text-stone-900 dark:text-white">
                    <MapPin className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    {pet.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Health Status
                  </p>
                  <p className="flex items-center gap-1 font-semibold text-stone-900 dark:text-white">
                    <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    {pet.healthStatus}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Vaccination Status
                  </p>
                  <p className="flex items-center gap-1 font-semibold text-stone-900 dark:text-white">
                    <Syringe className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    {pet.vaccinationStatus}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold text-stone-900 dark:text-white">
                  About {pet.name}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {pet.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Adoption Request Side Panel */}
        <aside className="h-fit rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <h2 className="text-xl font-bold text-stone-900 dark:text-white">
            Request Adoption
          </h2>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            Submit your preferred pickup date and a short note for the owner.
          </p>

          {isOwner && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
              You own this listing, so you cannot submit an adoption request for it.
            </div>
          )}

          {!isOwner && isAdopted && (
            <div className="mt-4 rounded-xl border border-stone-200 bg-stone-100 p-3.5 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300">
              This pet has already been adopted and is no longer accepting requests.
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="req-pet-name"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
              >
                Pet Name
              </label>
              <input
                id="req-pet-name"
                type="text"
                value={pet.name}
                readOnly
                className="w-full rounded-xl border border-stone-200 bg-stone-100 px-3.5 py-2.5 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
              />
            </div>

            <div>
              <label
                htmlFor="req-user-name"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
              >
                Your Name
              </label>
              <input
                id="req-user-name"
                type="text"
                value={user?.displayName || user?.email || ''}
                readOnly
                className="w-full rounded-xl border border-stone-200 bg-stone-100 px-3.5 py-2.5 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
              />
            </div>

            <div>
              <label
                htmlFor="req-user-email"
                className="mb-1 block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
              >
                Your Email
              </label>
              <input
                id="req-user-email"
                type="email"
                value={user?.email || ''}
                readOnly
                className="w-full rounded-xl border border-stone-200 bg-stone-100 px-3.5 py-2.5 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
              />
            </div>

            <div>
              <label
                htmlFor="req-pickup-date"
                className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                Pickup Date
              </label>
              <input
                id="req-pickup-date"
                type="date"
                min={today}
                disabled={isOwner || isAdopted}
                {...register('pickupDate', {
                  required: 'Pickup date is required',
                  validate: (val) => val >= today || 'Pickup date cannot be in the past',
                })}
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 disabled:opacity-60 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              />
              {errors.pickupDate && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.pickupDate.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="req-message"
                className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300"
              >
                Message
              </label>
              <textarea
                id="req-message"
                rows={4}
                disabled={isOwner || isAdopted}
                {...register('message', {
                  required: 'Please write a short message for the owner',
                })}
                placeholder="Tell the owner about your home and pet experience..."
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 disabled:opacity-60 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={formDisabled}
              className="w-full rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {requestMutation.isPending ? 'Submitting...' : 'Adopt'}
            </button>
          </form>
        </aside>
      </div>
    </section>
  );
}
