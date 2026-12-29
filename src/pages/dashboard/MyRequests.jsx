import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { Eye, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosClient from '../../api/axiosClient';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { Spinner } from '../../components/common/Spinner';
import { EmptyState, ErrorState } from '../../components/common/StateMessage';
import ConfirmDeleteModal from '../../components/pets/ConfirmDeleteModal';

const STATUS_BADGE = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  rejected: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
};

export default function MyRequests() {
  useDocumentTitle('My Requests');
  const queryClient = useQueryClient();
  const [cancellingRequest, setCancellingRequest] = useState(null);

  const {
    data: requests = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['my-requests'],
    queryFn: async () => {
      const res = await axiosClient.get('/requests/mine');
      return res.data.requests;
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (requestId) => {
      await axiosClient.delete(`/requests/${requestId}`);
    },
    onSuccess: () => {
      toast.success('Adoption request cancelled');
      setCancellingRequest(null);
      queryClient.invalidateQueries({ queryKey: ['my-requests'] });
      queryClient.invalidateQueries({ queryKey: ['pets'] });
      queryClient.invalidateQueries({ queryKey: ['featured-pets'] });
      queryClient.invalidateQueries({ queryKey: ['my-listings'] });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to cancel request');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          My Requests
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Track the status of your submitted adoption requests
        </p>
      </div>

      {isLoading ? (
        <div className="py-12">
          <Spinner label="Loading your requests..." />
        </div>
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : requests.length === 0 ? (
        <EmptyState
          title="No adoption requests yet"
          description="Browse available pets and submit a request when you find a match."
          action={
            <Link
              to="/pets"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Browse Pets
            </Link>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-800/60 dark:text-stone-400">
                <tr>
                  <th className="px-5 py-3.5">Pet Name</th>
                  <th className="px-5 py-3.5">Request Date</th>
                  <th className="px-5 py-3.5">Pickup Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {requests.map((reqItem) => (
                  <tr key={reqItem._id}>
                    <td className="px-5 py-4 font-semibold text-stone-900 dark:text-white">
                      {reqItem.petName}
                    </td>
                    <td className="px-5 py-4 text-stone-600 dark:text-stone-400">
                      {new Date(reqItem.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-stone-600 dark:text-stone-400">
                      {reqItem.pickupDate}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          STATUS_BADGE[reqItem.status] || ''
                        }`}
                      >
                        {reqItem.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/pets/${reqItem.petId}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => setCancellingRequest(reqItem)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AnimatePresence>
        {cancellingRequest && (
          <ConfirmDeleteModal
            title="Cancel Adoption Request?"
            message={`Are you sure you want to cancel your adoption request for ${cancellingRequest.petName}?`}
            isDeleting={cancelMutation.isPending}
            onConfirm={() => cancelMutation.mutate(cancellingRequest._id)}
            onCancel={() => setCancellingRequest(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
