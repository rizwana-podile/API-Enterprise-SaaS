import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { BarChart3, CheckCircle, XCircle, Clock, Calendar } from 'lucide-react';

export const ConsumerUsageAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const [statsRes, logsRes] = await Promise.all([
          api.get('/usage/stats'),
          api.get('/usage/logs', { params: { page, limit: 10 } }),
        ]);
        if (statsRes.data && statsRes.data.success) setStats(statsRes.data.data);
        if (logsRes.data && logsRes.data.success) {
          setLogs(logsRes.data.data);
          setTotalPages(logsRes.data.totalPages || 1);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsage();
  }, [page]);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading usage statistics...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Usage Analytics & Request Logs</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time metrics, status codes, and latency audit trail.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Requests Today"
          value={stats?.requestsToday || 0}
          icon={Calendar}
          color="brand"
        />
        <StatCard
          title="Requests This Month"
          value={stats?.requestsMonth?.toLocaleString() || 0}
          icon={BarChart3}
          color="emerald"
        />
        <StatCard
          title="Success Rate"
          value={`${stats?.successRate || 100}%`}
          icon={CheckCircle}
          color="purple"
        />
        <StatCard
          title="Avg Latency"
          value={`${stats?.avgResponseTime || 0} ms`}
          icon={Clock}
          color="amber"
        />
      </div>

      {/* API Breakdown */}
      {stats?.apiBreakdown?.length > 0 && (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Requests by API</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats.apiBreakdown.map((item) => (
              <div key={item._id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
                <span className="font-semibold text-white truncate mr-2">{item.apiName}</span>
                <span className="font-mono text-brand-400 font-bold">{item.count} calls</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Logs Table */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h3 className="text-sm font-bold text-white">Historical Request Log Stream</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-semibold">Timestamp</th>
                <th className="px-5 py-3 font-semibold">API</th>
                <th className="px-5 py-3 font-semibold">Method</th>
                <th className="px-5 py-3 font-semibold">Endpoint Path</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {logs.map((log) => (
                <tr key={log._id} className="hover:bg-slate-800/30">
                  <td className="px-5 py-3 text-slate-400 font-sans">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="px-5 py-3 font-sans font-bold text-white">{log.api?.name || 'API'}</td>
                  <td className="px-5 py-3 font-bold text-brand-400">{log.method}</td>
                  <td className="px-5 py-3 text-slate-200">{log.endpointPath}</td>
                  <td className="px-5 py-3">
                    <span className={`font-bold ${log.statusCode < 400 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {log.statusCode}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-300">{log.responseTimeMs} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Page {page} of {totalPages}</span>
            <div className="space-x-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 rounded bg-slate-800 disabled:opacity-40 text-slate-300 hover:text-white"
              >
                Previous
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1 rounded bg-slate-800 disabled:opacity-40 text-slate-300 hover:text-white"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default ConsumerUsageAnalytics;
