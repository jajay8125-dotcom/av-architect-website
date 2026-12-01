import React, { useCallback, useEffect, useState } from 'react';
import { Check, RefreshCw, Star, X } from 'lucide-react';

type Feedback = {
  id: string;
  name: string;
  rating: number;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

const isValidFeedback = (item: unknown): item is Feedback => {
  if (!item || typeof item !== 'object') return false;

  const feedback = item as Record<string, unknown>;

  return (
    typeof feedback.id === 'string' &&
    typeof feedback.name === 'string' &&
    typeof feedback.message === 'string' &&
    typeof feedback.rating === 'number' &&
    feedback.rating >= 1 &&
    feedback.rating <= 5 &&
    ['pending', 'approved', 'rejected'].includes(
      feedback.status as string
    ) &&
    typeof feedback.createdAt === 'string'
  );
};

const AdminFeedbackPanel: React.FC = () => {
  const [items, setItems] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updatingIds, setUpdatingIds] = useState<string[]>([]);

  const loadFeedback = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const response = await fetch('/api/admin/feedback', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('Could not load feedback. Please try again.');
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Invalid feedback data received from server.');
      }

      setItems(data.filter(isValidFeedback));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load feedback.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  const updateStatus = async (
    id: string,
    status: Feedback['status']
  ) => {
    if (updatingIds.includes(id)) return;

    try {
      setUpdatingIds((current) => [...current, id]);
      setError('');
      setSuccess('');

      const response = await fetch(
        `/api/admin/feedback/${encodeURIComponent(id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error('Could not update feedback. Please try again.');
      }

      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );

      setSuccess(`Feedback status changed to ${status}.`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not update feedback.'
      );
    } finally {
      setUpdatingIds((current) =>
        current.filter((itemId) => itemId !== id)
      );
    }
  };

  const pending = items.filter((item) => item.status === 'pending');
  const approved = items.filter((item) => item.status === 'approved');
  const rejected = items.filter((item) => item.status === 'rejected');

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable';
    }

    return parsedDate.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <section className="min-h-screen bg-[#F5F1E8] text-[#1C1C1A] p-4 sm:p-8 lg:p-10">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#A8895B] font-bold">
              Website Admin
            </p>

            <h1 className="text-3xl sm:text-4xl font-serif mt-2">
              Customer Feedback
            </h1>

            <p className="text-sm text-[#6F6A60] mt-2">
              Review customer feedback before it appears publicly.
            </p>
          </div>

          <button
            type="button"
            onClick={loadFeedback}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#D6CCBB] bg-white/60 hover:bg-white transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw
              className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
            />
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8">
          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-3 sm:p-4">
            <div className="text-[10px] sm:text-xs text-[#6F6A60] uppercase tracking-wider">
              Pending
            </div>
            <div className="text-2xl font-semibold mt-1">
              {pending.length}
            </div>
          </div>

          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-3 sm:p-4">
            <div className="text-[10px] sm:text-xs text-[#6F6A60] uppercase tracking-wider">
              Approved
            </div>
            <div className="text-2xl font-semibold mt-1">
              {approved.length}
            </div>
          </div>

          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-3 sm:p-4">
            <div className="text-[10px] sm:text-xs text-[#6F6A60] uppercase tracking-wider">
              Rejected
            </div>
            <div className="text-2xl font-semibold mt-1">
              {rejected.length}
            </div>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {success && (
          <div
            className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
            role="status"
          >
            {success}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="rounded-2xl bg-white/60 border border-[#D6CCBB] p-8 text-center text-sm text-[#6F6A60]">
            Loading feedback...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white/60 border border-[#D6CCBB] p-8 text-center text-sm text-[#6F6A60]">
            No customer feedback yet.
          </div>
        ) : (

          /* FEEDBACK LIST */
          <div className="space-y-4">
            {items.map((item) => {
              const isUpdating = updatingIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white/70 border border-[#D6CCBB] p-4 sm:p-6 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

                    {/* CUSTOMER DETAILS */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-semibold text-lg break-words">
                          {item.name}
                        </h2>

                        <span
                          className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
                            item.status === 'approved'
                              ? 'bg-green-100 text-green-700'
                              : item.status === 'rejected'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {/* RATING */}
                      <div
                        className="flex items-center gap-1 mt-2"
                        role="img"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className={`w-4 h-4 ${
                              index < item.rating
                                ? 'fill-[#A8895B] text-[#A8895B]'
                                : 'text-[#D6CCBB]'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      {/* MESSAGE */}
                      <p className="text-sm leading-relaxed text-[#4E4A43] mt-4 whitespace-pre-wrap break-words">
                        {item.message}
                      </p>

                      {/* DATE AND ID */}
                      <p className="text-[11px] text-[#8A8378] mt-4 break-all">
                        {formatDate(item.createdAt)} · ID: {item.id}
                      </p>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-wrap gap-2 shrink-0">

                      <button
                        type="button"
                        onClick={() => updateStatus(item.id, 'approved')}
                        disabled={isUpdating || item.status === 'approved'}
                        className="inline-flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg bg-[#A8895B] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Check className="w-4 h-4" />
                        Approve
                      </button>

                      <button
                        type="button"
                        onClick={() => updateStatus(item.id, 'rejected')}
                        disabled={isUpdating || item.status === 'rejected'}
                        className="inline-flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg border border-red-200 text-red-700 bg-red-50 text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <X className="w-4 h-4" />
                        Reject
                      </button>

                      {item.status !== 'pending' && (
                        <button
                          type="button"
                          onClick={() => updateStatus(item.id, 'pending')}
                          disabled={isUpdating}
                          className="px-3 sm:px-4 py-2.5 rounded-lg border border-[#D6CCBB] text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Pending
                        </button>
                      )}

                    </div>
                  </div>

                  {isUpdating && (
                    <p className="text-xs text-[#8A8378] mt-4">
                      Updating feedback...
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminFeedbackPanel;