import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import {
  Layers,
  Users,
  Activity,
  DollarSign,
  PlusCircle,
  TrendingUp,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const ProviderOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await api.get('/provider/overview');
        if (res.data && res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading your provider dashboard...</div>;
  }

  const stats = data?.stats || {};
  const callTrends = data?.callTrends || [];
  const topApis = data?.topApis || [];
  const recentSubs = data?.recentSubscriptions || [];

  return (
    <div className="space-y-8">
      {/* Title & CTAs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Provider Publisher Portal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Track API adoption, monthly revenue, request volume, and manage your published endpoints.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/provider/apis/new"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" /> Publish New API
          </Link>
          <Link
            to="/provider/health"
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs transition-colors"
          >
            Health Checks
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Published APIs"
          value={stats.totalApis || 0}
          icon={Layers}
          color="brand"
        />
        <StatCard
          title="Total Subscribers"
          value={stats.totalSubscribers || 0}
          icon={Users}
          color="emerald"
        />
        <StatCard
          title="Monthly Earnings"
          value={`$${stats.monthlyRevenue || 0}`}
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Total Calls Received"
          value={stats.totalCalls?.toLocaleString() || 0}
          icon={Activity}
          color="amber"
        />
      </div>

      {/* 7-Day Calls Chart */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Daily Inbound Request Volume</h3>
            <p className="text-xs text-slate-500">Aggregated calls across all your published APIs (last 7 days)</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={callTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" textAnchor="end" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              />
              <Bar dataKey="successful" fill="#10b981" radius={[4, 4, 0, 0]} name="Successful" />
              <Bar dataKey="errors" fill="#ef4444" radius={[4, 4, 0, 0]} name="Errors" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dual Section: Top APIs & Recent Subscribers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Performing APIs */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Top Performing APIs</h3>
            <Link to="/provider/apis" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              Manage APIs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {topApis.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">No APIs approved yet.</div>
          ) : (
            <div className="space-y-3">
              {topApis.map((a) => (
                <div key={a._id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{a.name}</h4>
                    <span className="text-[11px] text-slate-400">{a.subscribersCount || 0} subscribers</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {a.totalCalls?.toLocaleString() || 0}
                    </span>
                    <p className="text-[10px] text-slate-500">Total Calls</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Subscribers */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Recent Subscribers</h3>
            <Link to="/provider/subscribers" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentSubs.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">No subscribers yet.</div>
          ) : (
            <div className="space-y-2">
              {recentSubs.map((sub) => (
                <div key={sub._id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-white">{sub.user?.name || 'Developer'}</p>
                    <span className="text-[10px] text-slate-400">Subscribed to {sub.api?.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-brand-300">{sub.plan?.name}</span>
                    <p className="text-[10px] text-slate-500">${sub.plan?.price}/mo</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ProviderOverview;
