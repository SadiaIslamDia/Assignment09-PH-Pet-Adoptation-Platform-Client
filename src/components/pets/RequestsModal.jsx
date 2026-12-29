import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Calendar, Check, Mail, X } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useEscapeKey from '../../hooks/useEscapeKey';
import { Spinner } from '../common/Spinner';
import { EmptyState, ErrorState } from '../common/StateMessage';

const STATUS_BADGE = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  rejected: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
};

export default function RequestsModal({ pet, onClose }) {
  useEscapeKey(onClose);
  const queryClient = useQueryClient();

  const {
    data: requests = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['pet-requests', pet._id],
    queryFn: async () => {
      const res = await axiosClient.get(`/requests/pet/${pet._id}`);
      return res.data.requests;
    },
  });

  const actionMutation = useMutation({
    mutationFn: async ({ requestId, action }) => {
      const res = await axiosClient.patch(`/requests/${requestId}/${action}`);
      return res.data;
    },
    onSuccess: (_, { action }) => {
      toast.success(
        action === 'approve'
          ? 'Request approved and pet marked adopted'
          : 'Request rejected'
      );
      queryClient.invalidateQueries({ queryKey: ['pet-requests', pet._id] });
      queryClient.invalidateQueries({ queryKey: ['my-listings'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['featured-pets'] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Action failed');
    },
  });

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="requests-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900"
      >
        <div className="mb-5 flex items-center justify-between border-b border-stone-200 pb-3 dark:border-stone-800">
          <div>
            <h2
              id="requests-modal-title"
              className="text-xl font-bold text-stone-900 dark:text-white"
            >
              Adoption Requests for {pet.name}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Approving one request automatically rejects other pending requests.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isLoading ? (
          <div className="py-10">
            <Spinner label="Loading adoption requests..." />
          </div>
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : requests.length === 0 ? (
          <EmptyState
            title="No adoption requests yet"
            description="When someone requests to adopt this pet, their request will appear here."
          />
        ) : (
          <div className="space-y-4">
            {requests.map((reqItem) => {
              const isPending = reqItem.status === 'pending';
              return (
                <div
                  key={reqItem._id}
                  className="rounded-xl border border-stone-200 p-4 dark:border-stone-800"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white">
                        {reqItem.requesterName}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400">
                        <Mail className="h-3.5 w-3.5" />
                        {reqItem.requesterEmail}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400">
                        <Calendar className="h-3.5 w-3.5" />
                        Pickup Date: {reqItem.pickupDate}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        STATUS_BADGE[reqItem.status] || ''
                      }`}
                    >
                      {reqItem.status}
                    </span>
                  </div>

                  {reqItem.message && (
                    <p className="mt-3 rounded-lg bg-stone-50 p-3 text-sm text-stone-700 dark:bg-stone-800/60 dark:text-stone-300">
                      {reqItem.message}
                    </p>
                  )}

                  {isPending && (
                    <div className="mt-4 flex flex-wrap justify-end gap-2">
                      <button
                        type="button"
                        disabled={actionMutation.isPending}
                        onClick={() =>
                          actionMutation.mutate({
                            requestId: reqItem._id,
                            action: 'reject',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 px-3.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-60 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
                      >
                        <X className="h-3.5 w-3.5" />
                        Reject
                      </button>
                      <button
                        type="button"
                        disabled={actionMutation.isPending}
                        onClick={() =>
                          actionMutation.mutate({
                            requestId: reqItem._id,
                            action: 'approve',
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Approve
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}
