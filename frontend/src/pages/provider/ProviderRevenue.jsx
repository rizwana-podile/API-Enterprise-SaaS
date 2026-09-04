import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { DollarSign, Receipt, CreditCard, ArrowUpRight } from 'lucide-react';

export const ProviderRevenue = () => {
  const [revenueData, setRevenueData] = useState({ totalEarned: 0, data: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/provider/revenue')
      .then((res) => {
        if (res.data && res.data.success) {
          setRevenueData(res.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading revenue analytics...</div>;
  }

  const transactions = revenueData.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Revenue & Payout Analytics</h1>
        <p className="text-xs text-slate-400 mt-1">Net earnings, platform commission deductions, and subscription payments.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Net Earnings"
          value={`$${revenueData.totalEarned?.toFixed(2) || '0.00'}`}
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Paid Transactions"
          value={transactions.length}
          icon={Receipt}
          color="brand"
        />
        <StatCard
          title="Platform Commission"
          value="10%"
          icon={CreditCard}
          color="purple"
        />
      </div>

      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h3 className="text-sm font-bold text-white">Subscription Payment Ledger</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Date</th>
                <th className="px-5 py-3.5 font-semibold">Subscriber</th>
                <th className="px-5 py-3.5 font-semibold">API Product</th>
                <th className="px-5 py-3.5 font-semibold">Gross Amount</th>
                <th className="px-5 py-3.5 font-semibold">Platform Fee (10%)</th>
                <th className="px-5 py-3.5 font-semibold">Net Payout</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-500">
                    No paid transactions received yet.
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5 text-slate-400">{new Date(t.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5 font-bold text-white">{t.user?.name || 'Customer'}</td>
                    <td className="px-5 py-3.5 text-slate-300 font-semibold">{t.api?.name}</td>
                    <td className="px-5 py-3.5 font-mono text-slate-300">${t.amount?.toFixed(2)}</td>
                    <td className="px-5 py-3.5 font-mono text-rose-400">-${t.platformFee?.toFixed(2)}</td>
                    <td className="px-5 py-3.5 font-mono font-bold text-emerald-400">
                      ${t.providerAmount?.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5"><Badge status={t.status} /></td>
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
export default ProviderRevenue;
