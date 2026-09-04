import React from 'react';
import { Heart, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import { StarRating } from '../../../components/common/StarRating';

export const ApiHeader = ({
  apiData,
  userSubscription,
  isFavorited,
  onToggleFavorite,
  onOpenSubscribe,
  onOpenReport,
}) => {
  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="flex items-start gap-4 sm:gap-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-xl flex-shrink-0">
            {apiData.name.slice(0, 1)}
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {apiData.name}
              </h1>
              <span className="text-xs font-mono bg-slate-800 px-2.5 py-0.5 rounded-full text-slate-300">
                v{apiData.version || '1.0.0'}
              </span>
              <Badge status={apiData.pricingType} />
              <Badge status={apiData.healthStatus || 'online'} />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {apiData.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span>by <strong className="text-white">{apiData.provider?.company || apiData.provider?.name || 'Provider'}</strong></span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <StarRating rating={apiData.averageRating} size="w-3.5 h-3.5" />
                <strong className="text-white">{apiData.averageRating?.toFixed(1) || '5.0'}</strong>
                <span>({apiData.reviewCount || 0} reviews)</span>
              </div>
              <span>•</span>
              <span><strong className="text-white">{apiData.subscribersCount || 0}</strong> subscribers</span>
              <span>•</span>
              <span><strong className="text-white">{apiData.totalCalls?.toLocaleString() || 0}</strong> calls</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap md:flex-col items-center sm:items-end gap-3 flex-shrink-0">
          {userSubscription ? (
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" /> Subscribed ({userSubscription.plan?.name || 'Active'})
              </span>
              <p className="text-[10px] text-slate-500 mt-1">
                {userSubscription.currentPeriodUsage} / {userSubscription.currentPeriodLimit} calls used
              </p>
            </div>
          ) : (
            <button
              onClick={onOpenSubscribe}
              className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg shadow-brand-500/25 transition-all"
            >
              Subscribe Now
            </button>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleFavorite}
              className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                isFavorited
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-400 text-rose-400' : ''}`} />
              <span className="hidden sm:inline">{isFavorited ? 'Favorited' : 'Favorite'}</span>
            </button>

            <button
              onClick={onOpenReport}
              className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
            >
              <AlertTriangle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ApiHeader;
