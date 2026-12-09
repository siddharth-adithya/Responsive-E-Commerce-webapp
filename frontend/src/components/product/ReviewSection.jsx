import React, { useState } from 'react';
import { Star, CheckCircle, MessageSquare } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ReviewSection = ({ reviews = [], rating = 4.8, reviewCount = 0 }) => {
  const { showToast } = useToast();
  const [reviewList, setReviewList] = useState(reviews);
  const [showForm, setShowForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [authorName, setAuthorName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      showToast('Please fill out all fields', 'error');
      return;
    }

    const newRev = {
      id: Date.now(),
      authorName: authorName.trim(),
      rating: formRating,
      comment: comment.trim(),
      date: 'Just now',
      verifiedPurchase: true
    };

    setReviewList([newRev, ...reviewList]);
    setAuthorName('');
    setComment('');
    setShowForm(false);
    showToast('Thank you! Your campus review has been submitted.', 'success');
  };

  return (
    <div className="mt-12 pt-10 border-t border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl font-black text-slate-900">Student & Campus Reviews</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                />
              ))}
            </div>
            <span className="font-extrabold text-sm text-slate-800">{rating.toFixed(1)} out of 5</span>
            <span className="text-xs text-slate-400">({reviewList.length} verified reviews)</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 self-start"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          {showForm ? 'Cancel Review' : 'Write a Review'}
        </button>
      </div>

      {/* Review Submission Form */}
      {showForm && (
        <form onSubmit={handleSubmitReview} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 space-y-4 animate-slide-up">
          <h4 className="font-bold text-sm text-slate-800">Share your thoughts</h4>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Your Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setFormRating(star)}
                  className="p-1 focus:outline-none min-h-[36px] min-w-[36px]"
                >
                  <Star
                    className={`w-6 h-6 transition ${
                      star <= formRating
                        ? 'fill-amber-400 text-amber-400 scale-110'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Your Name / Hostel Block</label>
              <input
                type="text"
                required
                placeholder="e.g. Aditi S. (Block B)"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-white text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Your Feedback</label>
            <textarea
              required
              rows={3}
              placeholder="How was the flavor, temperature, portion size, and packaging?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-white text-xs border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-500"
            />
          </div>

          <button
            type="submit"
            className="py-2.5 px-6 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold shadow-md"
          >
            Submit Review
          </button>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviewList.length === 0 ? (
          <p className="text-xs text-slate-400 italic">No reviews yet. Be the first to leave one!</p>
        ) : (
          reviewList.map(review => (
            <div key={review.id} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-800">{review.authorName}</span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle className="w-3 h-3" /> Verified Buyer
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">{review.date || 'Recent'}</span>
              </div>

              <div className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3.5 h-3.5 ${star <= review.rating ? 'fill-amber-400' : 'text-slate-200'}`}
                  />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                "{review.comment}"
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
