import React, { useEffect, useState } from 'react';
import { Star, Send } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [feedback, setFeedback] = useState<Array<{ id: string; name: string; rating: number; message: string }>>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/feedback')
      .then((res) => res.json())
      .then((data) => setFeedback(data.feedback || []))
      .catch(() => {});
  }, []);

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rating: Number(rating), message }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Could not submit feedback.');

      setStatus(data.message || 'Thank you! Your feedback has been submitted.');
      setName('');
      setRating('5');
      setMessage('');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="testimonials" className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">
            Client Feedback
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight">
            Share Your <span className="text-[#A8895B] italic">Experience</span>
          </h2>
          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">
            Your feedback helps us improve and helps future clients choose with confidence.
          </p>
        </div>

        {feedback.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-12">
            {feedback.map((item) => (
              <article key={item.id} className="bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] p-6">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                  <div className="flex text-[#A8895B]" aria-label={`${item.rating} out of 5 stars`}>
                    {'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
                  </div>
                </div>
                <p className="text-sm text-[#6F6A60] leading-relaxed">{item.message}</p>
              </article>
            ))}
          </div>
        )}

        <div className="max-w-3xl mx-auto bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] p-6 sm:p-8 shadow-sm">
          <form onSubmit={submitFeedback} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2">Your Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B]"
                placeholder="Enter your name" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2">Rating</label>
              <select value={rating} onChange={(e) => setRating(e.target.value)}
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B]">
                <option value="5">★★★★★ — Excellent</option>
                <option value="4">★★★★☆ — Very Good</option>
                <option value="3">★★★☆☆ — Good</option>
                <option value="2">★★☆☆☆ — Needs Improvement</option>
                <option value="1">★☆☆☆☆ — Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2">Your Feedback</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={5}
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B] resize-none"
                placeholder="Tell us about your experience..." />
            </div>

            <button type="submit" disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] disabled:opacity-60 text-[#F5F1E8] text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>

            {status && <p className="text-sm text-[#6F6A60]">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};
