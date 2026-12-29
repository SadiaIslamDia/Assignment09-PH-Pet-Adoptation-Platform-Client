import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import PetForm from '../../components/pets/PetForm';

export default function AddPet() {
  useDocumentTitle('Add Pet');
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosClient.post('/pets', {
        ...data,
        age: Number(data.age),
        adoptionFee: Number(data.adoptionFee),
      });
      return res.data.pet;
    },
    onSuccess: () => {
      toast.success('Pet listed for adoption');
      queryClient.invalidateQueries({ queryKey: ['my-listings'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['featured-pets'] });
      navigate('/dashboard/my-listings');
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to add pet listing');
    },
  });

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          Add a Pet for Adoption
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Provide accurate health, vaccination, and care details for adopters.
        </p>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <PetForm
          ownerEmail={user?.email}
          onSubmit={(data) => createMutation.mutate(data)}
          isSubmitting={createMutation.isPending}
          submitLabel="Publish Listing"
        />
      </div>
    </div>
  );
}
