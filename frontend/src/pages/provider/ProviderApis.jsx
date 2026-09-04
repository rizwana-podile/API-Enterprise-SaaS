import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import {
  Layers,
  Plus,
  Search,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
  FileCode,
  AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const ProviderApis = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const fetchMyApis = async () => {
    try {
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (search) params.search = search;

      const res = await api.get('/provider/apis', { params });
      if (res.data && res.data.success) {
        setApis(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error fetching APIs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyApis();
  }, [statusFilter, search]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Permanently delete "${name}"? This action cannot be undone.`)) return;
    try {
      await api.delete(`/provider/apis/${id}`);
      toast.success('API deleted successfully');
      setApis(apis.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error deleting API');
    }
  };

  const handleDuplicate = async (id) => {
    try {
      const res = await api.post(`/provider/apis/${id}/duplicate`);
      toast.success(res.data.message || 'API cloned successfully!');
      fetchMyApis();
    } catch (err) {
      toast.error('Error cloning API');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">My Published APIs</h1>
          <p className="text-xs text-slate-400 mt-1">Manage specifications, endpoints, pricing tiers, and approval status.</p>
        </div>
        <Link
          to="/provider/apis/new"
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Create New API
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search my APIs..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          {['all', 'approved', 'pending', 'rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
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
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Subscribers</th>
                <th className="px-5 py-3.5 font-semibold">Total Calls</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-500">
                    Loading your APIs...
                  </td>
                </tr>
              ) : apis.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-500">
                    No APIs found matching this criteria.
                  </td>
                </tr>
              ) : (
                apis.map((a) => (
                  <tr key={a._id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                          {a.name.slice(0, 1)}
                        </div>
                        <div>
                          <h4 className="font-bold text-white line-clamp-1">{a.name}</h4>
                          <span className="font-mono text-[10px] text-slate-400">v{a.version}</span>
                        </div>
                      </div>
                      {a.status === 'rejected' && a.rejectionReason && (
                        <div className="mt-1.5 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 flex items-start gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                          <span><strong>Rejection Reason:</strong> {a.rejectionReason}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-slate-300">{a.category?.name || 'General'}</td>
                    <td className="px-5 py-3.5"><Badge status={a.status} /></td>
                    <td className="px-5 py-3.5 font-mono text-slate-200">{a.subscribersCount || 0}</td>
                    <td className="px-5 py-3.5 font-mono text-slate-200">{a.totalCalls?.toLocaleString() || 0}</td>
                    <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                      <Link
                        to={`/provider/apis/${a._id}/endpoints`}
                        className="text-xs text-brand-400 hover:text-brand-300 font-semibold inline-flex items-center gap-1"
                        title="Manage Endpoints"
                      >
                        <FileCode className="w-3.5 h-3.5" /> Endpoints
                      </Link>
                      <Link
                        to={`/provider/apis/${a._id}/edit`}
                        className="text-xs text-slate-300 hover:text-white font-semibold ml-2"
                        title="Edit Settings"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDuplicate(a._id)}
                        className="text-xs text-slate-400 hover:text-white font-semibold ml-2"
                        title="Clone API"
                      >
                        Clone
                      </button>
                      <button
                        onClick={() => handleDelete(a._id, a.name)}
                        className="text-xs text-rose-400 hover:text-rose-300 font-semibold ml-2"
                        title="Delete API"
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
      </div>
    </div>
  );
};
export default ProviderApis;
