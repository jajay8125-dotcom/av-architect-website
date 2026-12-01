import React, { useEffect, useState } from 'react';
import { Check, RefreshCw, Star, X } from 'lucide-react';

type Feedback = {
  id: string;
  name: string;
  rating: number;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

const AdminFeedbackPanel: React.FC = () => {
  const [items, setItems] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFeedback = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/admin/feedback');
      if (!response.ok) throw new Error('Could not load feedback.');
      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load feedback.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  const updateStatus = async (
    id: string,
    status: Feedback['status']
  ) => {
    try {
      const response = await fetch(`/api/admin/feedback/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) throw new Error('Could not update feedback.');

      setItems((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update feedback.');
    }
  };

  const pending = items.filter((item) => item.status === 'pending');
  const approved = items.filter((item) => item.status === 'approved');
  const rejected = items.filter((item) => item.status === 'rejected');

  return (
    <section className="min-h-screen bg-[#F5F1E8] text-[#1C1C1A] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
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
            onClick={loadFeedback}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#D6CCBB] bg-white/60 hover:bg-white transition"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-4">
            <div className="text-xs text-[#6F6A60] uppercase tracking-wider">Pending</div>
            <div className="text-2xl font-semibold mt-1">{pending.length}</div>
          </div>
          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-4">
            <div className="text-xs text-[#6F6A60] uppercase tracking-wider">Approved</div>
            <div className="text-2xl font-semibold mt-1">{approved.length}</div>
          </div>
          <div className="rounded-xl bg-white/60 border border-[#D6CCBB] p-4">
            <div className="text-xs text-[#6F6A60] uppercase tracking-wider">Rejected</div>
            <div className="text-2xl font-semibold mt-1">{rejected.length}</div>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-white/60 border border-[#D6CCBB] p-8 text-center text-sm text-[#6F6A60]">
            Loading feedback...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white/60 border border-[#D6CCBB] p-8 text-center text-sm text-[#6F6A60]">
            No customer feedback yet.
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white/70 border border-[#D6CCBB] p-5 sm:p-6 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-semibold text-lg">{item.name}</h2>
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

                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={`w-4 h-4 ${
                            index < item.rating
                              ? 'fill-[#A8895B] text-[#A8895B]'
                              : 'text-[#D6CCBB]'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-sm leading-relaxed text-[#4E4A43] mt-4 whitespace-pre-wrap">
                      {item.message}
                    </p>

                    <p className="text-[11px] text-[#8A8378] mt-4">
                      {new Date(item.createdAt).toLocaleString()} · {item.id}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      onClick={() => updateStatus(item.id, 'approved')}
                      disabled={item.status === 'approved'}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#A8895B] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-40"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>

                    <button
                      onClick={() => updateStatus(item.id, 'rejected')}
                      disabled={item.status === 'rejected'}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-red-200 text-red-700 bg-red-50 text-xs font-bold uppercase tracking-wider disabled:opacity-40"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>

                    {item.status !== 'pending' && (
                      <button
                        onClick={() => updateStatus(item.id, 'pending')}
                        className="px-4 py-2.5 rounded-lg border border-[#D6CCBB] text-xs font-bold uppercase tracking-wider"
                      >
                        Pending
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminFeedbackPanel;
