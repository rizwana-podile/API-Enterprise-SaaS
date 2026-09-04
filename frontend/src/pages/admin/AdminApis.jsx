import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Layers, Search, Trash2, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminApis = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchApis = async () => {
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (statusFilter !== 'all') params.status = statusFilter;

      const res = await api.get('/admin/apis', { params });
      if (res.data && res.data.success) {
        setApis(res.data.data);
        setTotalPages(res.data.totalPages || 1);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error fetching APIs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApis();
  }, [search, statusFilter, page]);

  const handleToggleSuspend = async (id, currentStatus) => {
    try {
      const res = await api.put(`/admin/apis/${id}/toggle-suspend`);
      toast.success(res.data.message);
      fetchApis();
    } catch (err) {
      toast.error('Error toggling API status');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Permanently delete "${name}" and all its endpoints?`)) return;
    try {
      await api.delete(`/provider/apis/${id}`);
      toast.success('API removed');
      fetchApis();
    } catch (err) {
      toast.error('Error deleting API');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">API Management</h1>
          <p className="text-xs text-slate-400 mt-1">
            Supervise all platform APIs across all providers, suspend policy violators, or remove listings.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search all APIs..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {['all', 'approved', 'pending', 'rejected', 'suspended'].map((st) => (
            <button
              key={st}
              onClick={() => { setStatusFilter(st); setPage(1); }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                statusFilter === st
                  ? 'bg-slate-800 text-white border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5 font-semibold">API Name</th>
                <th className="px-5 py-3.5 font-semibold">Provider</th>
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Subscribers</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-8 text-slate-500">Loading APIs...</td></tr>
              ) : apis.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-slate-500">No APIs found.</td></tr>
              ) : (
                apis.map((a) => (
                  <tr key={a._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5 font-bold text-white">
                      <div className="flex items-center gap-2">
                        <span>{a.name}</span>
                        <Link to={`/api/${a.slug}`} target="_blank" className="text-slate-500 hover:text-brand-400">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-300">{a.provider?.company || a.provider?.name}</td>
                    <td className="px-5 py-3.5 text-slate-400">{a.category?.name}</td>
                    <td className="px-5 py-3.5"><Badge status={a.status} /></td>
                    <td className="px-5 py-3.5 font-mono text-slate-200">{a.subscribersCount || 0}</td>
                    <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleSuspend(a._id, a.status)}
                        className={`text-xs font-semibold ${
                          a.status === 'suspended' ? 'text-emerald-400 hover:text-emerald-300' : 'text-amber-400 hover:text-amber-300'
                        }`}
                      >
                        {a.status === 'suspended' ? 'Re-activate' : 'Suspend'}
                      </button>
                      <button
                        onClick={() => handleDelete(a._id, a.name)}
                        className="text-xs text-rose-400 hover:text-rose-300 font-semibold ml-2"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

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
export default AdminApis;
