import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { Modal } from '../../components/common/Modal';
import { Plus, Edit, Trash2, ArrowLeft, FileCode, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProviderEndpoints = () => {
  const { id } = useParams();
  const [apiData, setApiData] = useState(null);
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Endpoint Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEndpoint, setEditingEndpoint] = useState(null);
  const [name, setName] = useState('');
  const [method, setMethod] = useState('GET');
  const [path, setPath] = useState('');
  const [description, setDescription] = useState('');
  const [mockJson, setMockJson] = useState('{\n  "success": true,\n  "data": {}\n}');
  const [saving, setSaving] = useState(false);

  const fetchEndpoints = async () => {
    try {
      const [apiRes, epRes] = await Promise.all([
        api.get(`/apis/${id}`),
        api.get(`/provider/apis/${id}/endpoints`),
      ]);
      if (apiRes.data && apiRes.data.data) setApiData(apiRes.data.data);
      if (epRes.data && epRes.data.data) setEndpoints(epRes.data.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load endpoints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEndpoints();
  }, [id]);

  const openAddModal = () => {
    setEditingEndpoint(null);
    setName('');
    setMethod('GET');
    setPath('');
    setDescription('');
    setMockJson('{\n  "success": true,\n  "data": {}\n}');
    setModalOpen(true);
  };

  const openEditModal = (ep) => {
    setEditingEndpoint(ep);
    setName(ep.name);
    setMethod(ep.method);
    setPath(ep.path);
    setDescription(ep.description || '');
    setMockJson(JSON.stringify(ep.mockResponse || { success: true }, null, 2));
    setModalOpen(true);
  };

  const handleSaveEndpoint = async (e) => {
    e.preventDefault();
    setSaving(true);

    let parsedMock = { success: true };
    try {
      if (mockJson.trim()) parsedMock = JSON.parse(mockJson);
    } catch (err) {
      toast.error('Invalid JSON in mock response');
      setSaving(false);
      return;
    }

    const payload = {
      name,
      method,
      path: path.startsWith('/') ? path : `/${path}`,
      description,
      mockResponse: parsedMock,
    };

    try {
      if (editingEndpoint) {
        await api.put(`/provider/endpoints/${editingEndpoint._id}`, payload);
        toast.success('Endpoint updated');
      } else {
        await api.post(`/provider/apis/${id}/endpoints`, payload);
        toast.success('Endpoint added');
      }
      setModalOpen(false);
      fetchEndpoints();
    } catch (err) {
      toast.error('Error saving endpoint');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (epId) => {
    if (!window.confirm('Delete this endpoint?')) return;
    try {
      await api.delete(`/provider/endpoints/${epId}`);
      toast.success('Endpoint deleted');
      setEndpoints(endpoints.filter((e) => e._id !== epId));
    } catch (err) {
      toast.error('Error deleting endpoint');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading endpoints...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/provider/apis"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Manage Endpoints: {apiData?.name}
            </h1>
            <p className="text-xs text-slate-400 mt-1">Configure HTTP paths, parameters, schemas, and sandbox mock responses.</p>
          </div>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Endpoint
        </button>
      </div>

      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-semibold">Method</th>
                <th className="px-5 py-3 font-semibold">Path</th>
                <th className="px-5 py-3 font-semibold">Endpoint Name</th>
                <th className="px-5 py-3 font-semibold">Description</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {endpoints.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-500">
                    No endpoints configured yet. Click "Add Endpoint" to create your first route.
                  </td>
                </tr>
              ) : (
                endpoints.map((ep) => (
                  <tr key={ep._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded font-bold bg-slate-800 text-brand-400">
                        {ep.method}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-white text-xs font-semibold">{ep.path}</td>
                    <td className="px-5 py-3.5 text-slate-200 font-bold">{ep.name}</td>
                    <td className="px-5 py-3.5 text-slate-400 line-clamp-1">{ep.description || '-'}</td>
                    <td className="px-5 py-3.5 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(ep)}
                        className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(ep._id)}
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
      </div>

      {/* Add / Edit Endpoint Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingEndpoint ? 'Edit Endpoint' : 'Add New Endpoint'}
      >
        <form onSubmit={handleSaveEndpoint} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white focus:outline-none"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-300">Path (e.g. /current)</label>
              <input
                type="text"
                required
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/route"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Endpoint Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Get Current Weather"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summary of what this endpoint returns..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Mock Response JSON (Used in Playground)</label>
            <textarea
              rows={5}
              value={mockJson}
              onChange={(e) => setMockJson(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 focus:outline-none focus:border-brand-500 leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {saving ? 'Saving...' : 'Save Endpoint'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default ProviderEndpoints;
