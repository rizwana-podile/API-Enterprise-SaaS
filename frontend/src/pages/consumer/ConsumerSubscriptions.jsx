import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { CreditCard, ExternalLink, AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const ConsumerSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubscriptions = async () => {
    try {
      const res = await api.get('/subscriptions/my');
      if (res.data && res.data.success) {
        setSubscriptions(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleCancel = async (id, apiName) => {
    if (!window.confirm(`Are you sure you want to cancel your subscription to "${apiName}"?`)) return;

    try {
      const res = await api.put(`/subscriptions/${id}/cancel`);
      toast.success(res.data.message || 'Subscription cancelled');
      fetchSubscriptions();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error cancelling subscription');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading your subscriptions...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Active Subscriptions</h1>
          <p className="text-xs text-slate-400 mt-1">Manage your subscribed API plans, quotas, and renewals.</p>
        </div>
        <Link
          to="/marketplace"
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          Subscribe to New API
        </Link>
      </div>

      {subscriptions.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <CreditCard className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No active subscriptions</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Discover thousands of production-ready APIs on the marketplace and subscribe to unlock API access.
          </p>
          <Link
            to="/marketplace"
            className="inline-block px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold"
          >
            Explore Marketplace
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub) => {
            const usagePercent = Math.min(
              100,
              Math.round(((sub.currentPeriodUsage || 0) / (sub.currentPeriodLimit || 1)) * 100)
            );

            return (
              <div
                key={sub._id}
                className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white line-clamp-1">{sub.api?.name}</h3>
                      <p className="text-xs text-slate-400">by {sub.api?.provider?.company || 'Provider'}</p>
                    </div>
                    <Badge status={sub.status} />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400">Current Plan:</span>
                      <p className="font-bold text-white">{sub.plan?.name || 'Free'}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400">Billing:</span>
                      <p className="font-extrabold text-brand-400">${sub.plan?.price || 0}/mo</p>
                    </div>
                  </div>

                  {/* Quota Progress */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Quota Usage:</span>
                      <span className="font-mono font-bold text-slate-200">
                        {sub.currentPeriodUsage?.toLocaleString()} / {sub.currentPeriodLimit?.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          usagePercent > 85 ? 'bg-rose-500' : usagePercent > 60 ? 'bg-amber-500' : 'bg-brand-500'
                        }`}
                        style={{ width: `${usagePercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 block text-right">{usagePercent}% consumed</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <Link
                    to={`/api/${sub.api?.slug}`}
                    className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
                  >
                    View Specs <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  {sub.status === 'active' && (
                    <button
                      onClick={() => handleCancel(sub._id, sub.api?.name)}
                      className="text-xs font-semibold text-rose-400 hover:text-rose-300"
                    >
                      Cancel Plan
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default ConsumerSubscriptions;
