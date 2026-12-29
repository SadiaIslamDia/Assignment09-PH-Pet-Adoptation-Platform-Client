import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useEscapeKey from '../../hooks/useEscapeKey';
import PetForm from './PetForm';

export default function EditPetModal({ pet, onClose }) {
  useEscapeKey(onClose);
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosClient.patch(`/pets/${pet._id}`, {
        ...data,
        age: Number(data.age),
        adoptionFee: Number(data.adoptionFee),
      });
      return res.data.pet;
    },
    onSuccess: () => {
      toast.success('Pet listing updated');
      queryClient.invalidateQueries({ queryKey: ['my-listings'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['featured-pets'] });
      queryClient.invalidateQueries({ queryKey: ['pet', pet._id] });
      onClose();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to update listing');
    },
  });

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-pet-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="mb-5 flex items-center justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
          <h2 id="edit-pet-title" className="text-xl font-bold text-stone-900 dark:text-white">
            Edit {pet.name}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <PetForm
          defaultValues={pet}
          ownerEmail={pet.ownerEmail}
          onSubmit={(data) => updateMutation.mutate(data)}
          isSubmitting={updateMutation.isPending}
          submitLabel="Update Pet"
          onCancel={onClose}
        />
      </motion.div>
    </div>
  );
}
