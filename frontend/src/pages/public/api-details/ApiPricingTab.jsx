import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const ApiPricingTab = ({ apiData, userSubscription, onSelectPlan }) => {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h3 className="text-2xl font-extrabold text-white tracking-tight">Predictable & Flexible Pricing</h3>
        <p className="text-xs sm:text-sm text-slate-400">Choose a subscription tier that matches your project scale.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {apiData.plans?.map((plan) => {
          const isCurrent = userSubscription?.plan?._id === plan._id;
          return (
            <div
              key={plan._id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all relative ${
                plan.isPopular
                  ? 'bg-slate-900 border-2 border-brand-500 shadow-2xl shadow-brand-500/10'
                  : 'bg-slate-900/50 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-500 text-white text-[10px] font-extrabold uppercase tracking-widest">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{plan.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">Ideal for growing applications.</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">${plan.price}</span>
                  <span className="text-xs text-slate-400 font-medium">/ month</span>
                </div>

                <div className="text-xs text-slate-300 font-semibold pt-2 border-t border-slate-800 space-y-1">
                  <div><strong className="text-brand-400">{plan.requestLimit?.toLocaleString()}</strong> calls included</div>
                  <div className="text-slate-400 font-normal">{plan.rateLimitPerMinute} requests per minute limit</div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300 pt-3">
                  {plan.features?.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={isCurrent}
                onClick={() => onSelectPlan(plan)}
                className={`w-full py-3 rounded-xl text-xs font-bold transition-all ${
                  isCurrent
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                    : plan.isPopular
                    ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                {isCurrent ? 'Current Plan' : plan.price === 0 ? 'Start Free' : `Subscribe for $${plan.price}/mo`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ApiPricingTab;
