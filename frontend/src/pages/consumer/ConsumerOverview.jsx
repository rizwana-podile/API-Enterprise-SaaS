import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import {
  CreditCard,
  Key,
  Activity,
  DollarSign,
  Heart,
  ArrowRight,
  Terminal,
  Clock,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const ConsumerOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await api.get('/consumer/overview');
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
    return <div className="text-center py-20 text-xs text-slate-400">Loading your consumer analytics...</div>;
  }

  const stats = data?.stats || {};
  const activeSubscriptions = data?.activeSubscriptions || [];
  const usageTrends = data?.usageTrends || [];
  const recentCalls = data?.recentCalls || [];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Consumer Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">
            Monitor your API consumption, active subscriptions, rate limits, and latency metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/consumer/playground"
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all"
          >
            <Terminal className="w-4 h-4" /> Open Playground
          </Link>
          <Link
            to="/marketplace"
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs transition-colors"
          >
            Browse APIs
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Subscriptions"
          value={stats.totalSubscriptions || 0}
          icon={CreditCard}
          color="brand"
        />
        <StatCard
          title="Active API Keys"
          value={stats.activeKeys || 0}
          icon={Key}
          color="emerald"
        />
        <StatCard
          title="Total API Calls"
          value={stats.totalCalls?.toLocaleString() || 0}
          icon={Activity}
          color="purple"
        />
        <StatCard
          title="Monthly Spend"
          value={`$${stats.monthlySpending || 0}`}
          icon={DollarSign}
          color="amber"
        />
      </div>

      {/* Usage Trends Chart */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white tracking-tight">API Request Volume (Last 7 Days)</h3>
          <span className="text-[11px] text-slate-500">Hourly aggregation</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usageTrends}>
              <defs>
                <linearGradient id="callsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" textAnchor="end" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#callsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dual Section: Active Subscriptions & Recent API Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Subscriptions */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Active Subscriptions</h3>
            <Link to="/consumer/subscriptions" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {activeSubscriptions.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No active subscriptions yet. Explore the marketplace to subscribe to an API.
            </div>
          ) : (
            <div className="space-y-3">
              {activeSubscriptions.map((sub) => (
                <div key={sub._id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{sub.api?.name}</h4>
                    <span className="text-[11px] text-slate-400">Plan: {sub.plan?.name} (${sub.plan?.price}/mo)</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-brand-300">
                      {sub.currentPeriodUsage} / {sub.currentPeriodLimit}
                    </span>
                    <p className="text-[10px] text-slate-500">Requests Used</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent API Activity Logs */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Recent API Requests</h3>
            <Link to="/consumer/usage" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              Full logs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentCalls.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No recent requests logged. Test an API in the playground.
            </div>
          ) : (
            <div className="space-y-2">
              {recentCalls.map((log) => (
                <div key={log._id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-brand-300 font-bold">
                      {log.method}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-slate-200">{log.endpointPath}</p>
                      <span className="text-[10px] text-slate-500">{log.api?.name}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`font-mono text-[11px] font-bold ${log.statusCode < 400 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {log.statusCode}
                    </span>
                    <p className="text-[10px] text-slate-500">{log.responseTimeMs}ms</p>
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
export default ConsumerOverview;
