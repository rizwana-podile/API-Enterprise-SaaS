import React from 'react';
import { Star } from 'lucide-react';

export const StarRating = ({ rating = 0, onRate, size = 'w-4 h-4', readOnly = true }) => {
  return (
    <div role="group" aria-label={`Rating ${Math.max(0, Math.min(5, Number(rating) || 0))} out of 5`} className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
          disabled={readOnly}
          onClick={() => onRate && onRate(star)}
          className={`${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'} transition-transform`}
        >
          <Star
            className={`${size} ${
              star <= Math.round(rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-600'
            }`}
          />
        </button>
      ))}
    </div>
  );
};
export default StarRating;
