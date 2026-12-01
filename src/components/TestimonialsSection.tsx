import React, { useEffect, useState } from 'react';
import { Star, Send } from 'lucide-react';

interface FeedbackItem {
  id: string;
  name: string;
  rating: number;
  message: string;
}

export const TestimonialsSection: React.FC = () => {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);

  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [message, setMessage] = useState('');

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Load customer feedback
  const loadFeedback = async () => {
    setFetching(true);

    try {
      const res = await fetch('/api/feedback');

      if (!res.ok) {
        throw new Error('Unable to load feedback.');
      }

      const data = await res.json();

      const validFeedback = Array.isArray(data.feedback)
        ? data.feedback.filter((item: FeedbackItem) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            typeof item.message === 'string' &&
            Number.isInteger(item.rating) &&
            item.rating >= 1 &&
            item.rating <= 5
          )
        : [];

      setFeedback(validFeedback);

    } catch (error) {
      console.error('Feedback loading error:', error);
      setFeedback([]);

    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  // Submit Customer Feedback
  const submitFeedback = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setStatus('');

    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const selectedRating = Number(rating);

    if (!cleanName || !cleanMessage) {
      setStatus('Please enter your name and feedback.');
      setLoading(false);
      return;
    }

    if (cleanName.length > 80) {
      setStatus('Name must be 80 characters or less.');
      setLoading(false);
      return;
    }

    if (cleanMessage.length > 2000) {
      setStatus('Feedback must be 2000 characters or less.');
      setLoading(false);
      return;
    }

    if (
      !Number.isInteger(selectedRating) ||
      selectedRating < 1 ||
      selectedRating > 5
    ) {
      setStatus('Please select a valid rating.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: cleanName,
          rating: selectedRating,
          message: cleanMessage
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || 'Could not submit feedback.'
        );
      }

      setStatus(
        data.message ||
        'Thank you! Your feedback has been submitted.'
      );

      setName('');
      setRating('5');
      setMessage('');

      // Reload feedback after successful submission
      await loadFeedback();

    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 bg-[#F5F1E8] border-t border-[#D6CCBB] relative text-[#1C1C1A]"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="text-[#A8895B] font-sans text-xs font-semibold px-3.5 py-1 rounded-full bg-[#A8895B]/10 border border-[#A8895B]/30 uppercase tracking-widest">

            Client Feedback

          </span>

          <h2
            id="testimonials-heading"
            className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1C1A] mt-4 tracking-tight"
          >

            Share Your{' '}

            <span className="text-[#A8895B] italic">
              Experience
            </span>

          </h2>

          <p className="mt-4 text-[#6F6A60] text-base sm:text-lg font-light leading-relaxed">

            Your feedback about our 2D floor plans, 3D house
            elevations, architectural designs and interior
            visualization services helps us improve.

          </p>

        </div>

        {/* Customer Feedback List */}

        {fetching ? (

          <p
            className="text-center text-sm text-[#6F6A60] mb-10"
            role="status"
          >
            Loading customer feedback...
          </p>

        ) : feedback.length > 0 ? (

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-12"
            aria-label="Customer feedback"
          >

            {feedback.map((item) => (

              <article
                key={item.id}
                className="bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] p-6"
              >

                <div className="flex items-center justify-between gap-4 mb-3">

                  <h3 className="font-serif text-xl font-bold">

                    {item.name}

                  </h3>

                  <div
                    className="flex text-[#A8895B]"
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                  >

                    {Array.from({ length: 5 }).map((_, index) => (

                      <Star
                        key={index}
                        className={`w-4 h-4 ${
                          index < item.rating
                            ? 'fill-current'
                            : ''
                        }`}
                      />

                    ))}

                  </div>

                </div>

                <p className="text-sm text-[#6F6A60] leading-relaxed whitespace-pre-wrap break-words">

                  {item.message}

                </p>

              </article>

            ))}

          </div>

        ) : (

          <p className="text-center text-sm text-[#6F6A60] mb-10">

            Be the first to share your experience.

          </p>

        )}

        {/* Feedback Form */}

        <div className="max-w-3xl mx-auto bg-[#EDE6D8] rounded-2xl border border-[#D6CCBB] p-6 sm:p-8 shadow-sm">

          <div className="mb-6">

            <h3 className="font-serif text-2xl font-bold text-[#1C1C1A]">

              Submit Your Feedback

            </h3>

            <p className="text-sm text-[#6F6A60] mt-2">

              Share your experience with AV Architect.

            </p>

          </div>

          <form
            onSubmit={submitFeedback}
            className="space-y-5"
          >

            {/* Name */}

            <div>

              <label
                htmlFor="feedback-name"
                className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2"
              >

                Your Name

              </label>

              <input
                id="feedback-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B] focus:ring-2 focus:ring-[#A8895B]/20"
              />

            </div>

            {/* Rating */}

            <div>

              <label
                htmlFor="feedback-rating"
                className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2"
              >

                Your Rating

              </label>

              <select
                id="feedback-rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B] focus:ring-2 focus:ring-[#A8895B]/20"
              >

                <option value="5">
                  ★★★★★ — Excellent
                </option>

                <option value="4">
                  ★★★★☆ — Very Good
                </option>

                <option value="3">
                  ★★★☆☆ — Good
                </option>

                <option value="2">
                  ★★☆☆☆ — Needs Improvement
                </option>

                <option value="1">
                  ★☆☆☆☆ — Poor
                </option>

              </select>

            </div>

            {/* Message */}

            <div>

              <label
                htmlFor="feedback-message"
                className="block text-xs font-semibold uppercase tracking-widest text-[#6F6A60] mb-2"
              >

                Your Feedback

              </label>

              <textarea
                id="feedback-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                maxLength={2000}
                placeholder="Tell us about your experience..."
                className="w-full rounded-xl bg-[#F5F1E8] border border-[#D6CCBB] px-4 py-3 text-sm outline-none focus:border-[#A8895B] focus:ring-2 focus:ring-[#A8895B]/20 resize-none"
              />

              <p className="text-right text-xs text-[#6F6A60] mt-1">

                {message.length}/2000

              </p>

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#A8895B] hover:bg-[#B99B6B] disabled:opacity-60 text-[#F5F1E8] text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
            >

              <Send className="w-4 h-4" />

              {loading
                ? 'Submitting...'
                : 'Submit Feedback'}

            </button>

            {/* Status Message */}

            {status && (

              <p
                className="text-sm text-[#6F6A60]"
                role="status"
                aria-live="polite"
              >

                {status}

              </p>

            )}

          </form>

        </div>

      </div>

    </section>
  );
};