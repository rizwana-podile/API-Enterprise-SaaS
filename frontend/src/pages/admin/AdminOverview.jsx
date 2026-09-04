import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import {
  Users,
  Layers,
  CheckSquare,
  DollarSign,
  Activity,
  AlertTriangle,
  Receipt,
  ArrowRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

export const AdminOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await api.get('/admin/overview');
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
    return <div className="text-center py-20 text-xs text-slate-400">Loading platform metrics...</div>;
  }

  const metrics = data?.metrics || {};
  const trends = data?.analyticsTrends || [];
  const recentUsers = data?.recentUsers || [];
  const recentTx = data?.recentTransactions || [];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Super-Admin Platform Console</h1>
          <p className="text-xs text-slate-400 mt-1">
            Global operational overview across users, API review queues, marketplace transactions, and compliance reports.
          </p>
        </div>
        {metrics.pendingApis > 0 && (
          <Link
            to="/admin/approval-queue"
            className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-2 hover:bg-amber-500/20 transition-colors self-start sm:self-auto"
          >
            <CheckSquare className="w-4 h-4" /> {metrics.pendingApis} APIs Pending Approval
          </Link>
        )}
      </div>

      {/* Row 1: Core KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={metrics.totalUsers || 0}
          icon={Users}
          color="brand"
        />
        <StatCard
          title="Pending API Queue"
          value={metrics.pendingApis || 0}
          icon={CheckSquare}
          color={metrics.pendingApis > 0 ? 'amber' : 'emerald'}
        />
        <StatCard
          title="Platform Net Revenue"
          value={`$${metrics.totalPlatformRevenue?.toFixed(2) || '0.00'}`}
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Total Platform Calls"
          value={metrics.totalCalls?.toLocaleString() || 0}
          icon={Activity}
          color="emerald"
        />
      </div>

      {/* Row 2: Secondary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-800 text-xs">
        <div>
          <span className="text-slate-500 block">Providers</span>
          <strong className="text-base text-white">{metrics.totalProviders || 0}</strong>
        </div>
        <div>
          <span className="text-slate-500 block">Consumers</span>
          <strong className="text-base text-white">{metrics.totalConsumers || 0}</strong>
        </div>
        <div>
          <span className="text-slate-500 block">Approved APIs</span>
          <strong className="text-base text-emerald-400">{metrics.approvedApis || 0}</strong>
        </div>
        <div>
          <span className="text-slate-500 block">Pending Reports</span>
          <strong className="text-base text-rose-400">{metrics.pendingReports || 0}</strong>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Platform Activity & Revenue Trend (7 Days)</h3>
            <p className="text-xs text-slate-500">Live API call traffic and platform commission revenue</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" textAnchor="end" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              />
              <Line type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="API Calls" />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Commission ($)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables: Recent Registrations & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Registrations */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Recent User Registrations</h3>
            <Link to="/admin/users" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              Manage users <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {recentUsers.map((u) => (
              <div key={u._id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">{u.name}</p>
                  <span className="text-[11px] text-slate-500">{u.email}</span>
                </div>
                <div className="text-right flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-bold uppercase text-slate-300">
                    {u.role}
                  </span>
                  <Badge status={u.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white">Recent Transactions</h3>
            <Link to="/admin/transactions" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
              All transactions <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {recentTx.map((t) => (
              <div key={t._id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">{t.user?.name || 'Customer'}</p>
                  <span className="text-[10px] text-slate-400">Subscribed to {t.api?.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-emerald-400">${t.amount?.toFixed(2)}</span>
                  <p className="text-[10px] text-slate-500">Fee: ${t.platformFee?.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminOverview;
