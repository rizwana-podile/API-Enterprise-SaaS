import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Users, Mail, Calendar, Activity } from 'lucide-react';

export const ProviderSubscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/provider/subscribers')
      .then((res) => {
        if (res.data && res.data.success) {
          setSubscribers(res.data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading subscribers...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Active API Subscribers</h1>
        <p className="text-xs text-slate-400 mt-1">Review developers and companies currently subscribed to your API endpoints.</p>
      </div>

      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Developer</th>
                <th className="px-5 py-3.5 font-semibold">Subscribed API</th>
                <th className="px-5 py-3.5 font-semibold">Plan Tier</th>
                <th className="px-5 py-3.5 font-semibold">Billing</th>
                <th className="px-5 py-3.5 font-semibold">Usage</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {subscribers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-500">
                    No subscribers yet.
                  </td>
                </tr>
              ) : (
                subscribers.map((sub) => (
                  <tr key={sub._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-white">{sub.user?.name || 'Developer'}</p>
                      <p className="text-[11px] text-slate-500">{sub.user?.email}</p>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-white">{sub.api?.name}</td>
                    <td className="px-5 py-3.5 font-semibold text-brand-300">{sub.plan?.name}</td>
                    <td className="px-5 py-3.5 font-extrabold text-white">${sub.plan?.price || 0}/mo</td>
                    <td className="px-5 py-3.5 font-mono text-slate-300">
                      {sub.currentPeriodUsage} / {sub.currentPeriodLimit}
                    </td>
                    <td className="px-5 py-3.5"><Badge status={sub.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ProviderSubscribers;
