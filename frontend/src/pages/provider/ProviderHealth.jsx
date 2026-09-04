import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Activity, Play, CheckCircle2, AlertTriangle, Clock, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProviderHealth = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pingingId, setPingingId] = useState(null);

  const fetchApis = async () => {
    try {
      const res = await api.get('/provider/apis');
      if (res.data && res.data.success) {
        setApis(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApis();
  }, []);

  const runHealthCheck = async (id, name) => {
    setPingingId(id);
    try {
      const res = await api.post(`/provider/apis/${id}/health-check`);
      if (res.data && res.data.success) {
        toast.success(`"${name}" is ${res.data.healthStatus} (${res.data.responseTimeMs}ms)`);
        setApis((prev) =>
          prev.map((a) =>
            a._id === id
              ? {
                  ...a,
                  healthStatus: res.data.healthStatus,
                  lastHealthCheck: res.data.lastChecked,
                }
              : a
          )
        );
      }
    } catch (err) {
      toast.error('Health check ping failed');
    } finally {
      setPingingId(null);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading API health monitors...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">API Health & Latency Monitor</h1>
        <p className="text-xs text-slate-400 mt-1">
          Perform live health checks against your base URLs and measure edge propagation times.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {apis.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-500 text-xs">
            No published APIs to monitor.
          </div>
        ) : (
          apis.map((a) => (
            <div
              key={a._id}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">{a.name}</h3>
                  <p className="text-xs font-mono text-slate-400">{a.baseUrl}</p>
                </div>
                <Badge status={a.healthStatus || 'online'} />
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-center">
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase font-bold">Total Calls</span>
                  <span className="font-mono font-bold text-white">{a.totalCalls?.toLocaleString() || 0}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase font-bold">Success Rate</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {a.totalCalls > 0
                      ? `${Math.round(((a.successCalls || a.totalCalls) / a.totalCalls) * 100)}%`
                      : '100%'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase font-bold">Last Checked</span>
                  <span className="text-slate-400 text-[11px]">
                    {a.lastHealthCheck ? new Date(a.lastHealthCheck).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Never'}
                  </span>
                </div>
              </div>

              <button
                disabled={pingingId === a._id}
                onClick={() => runHealthCheck(a._id, a.name)}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {pingingId === a._id ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-400" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
                )}
                {pingingId === a._id ? 'Pinging Upstream Base URL...' : 'Run Live Ping Check'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default ProviderHealth;
