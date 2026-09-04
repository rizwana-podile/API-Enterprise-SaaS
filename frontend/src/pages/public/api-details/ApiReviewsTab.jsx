import React from 'react';
import { StarRating } from '../../../components/common/StarRating';

export const ApiReviewsTab = ({ apiData, onOpenWriteReview }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-white">Developer Reviews & Ratings</h3>
          <p className="text-xs text-slate-400">Real feedback from developers using this API in production.</p>
        </div>
        <button
          onClick={onOpenWriteReview}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all"
        >
          Write a Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {!apiData.reviews || apiData.reviews.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-500 text-xs">
            No reviews yet. Be the first to review this API!
          </div>
        ) : (
          apiData.reviews.map((rev) => (
            <div key={rev._id} className="rounded-2xl bg-slate-900/50 border border-slate-800 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white text-xs font-bold uppercase">
                    {rev.user?.name?.slice(0, 2) || 'U'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{rev.user?.name || 'Developer'}</h4>
                    <span className="text-[10px] text-slate-500">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <StarRating rating={rev.rating} size="w-3.5 h-3.5" />
              </div>

              <h5 className="text-xs font-bold text-slate-200">{rev.title}</h5>
              <p className="text-xs text-slate-400 leading-relaxed">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default ApiReviewsTab;
