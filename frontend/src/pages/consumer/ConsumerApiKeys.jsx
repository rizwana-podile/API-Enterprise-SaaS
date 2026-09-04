import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Key, Plus, Copy, Check, RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export const ConsumerApiKeys = () => {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);

  // Generate Key Modal
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [generateLoading, setGenerateLoading] = useState(false);

  // Newly created raw key display modal
  const [newlyCreatedKey, setNewlyCreatedKey] = useState(null);
  const [copied, setCopied] = useState(false);

  const fetchKeys = async () => {
    try {
      const res = await api.get('/api-keys');
      if (res.data && res.data.success) {
        setKeys(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load API keys');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleGenerateKey = async (e) => {
    e.preventDefault();
    setGenerateLoading(true);
    try {
      const res = await api.post('/api-keys', { name: keyName || 'Production API Key' });
      if (res.data && res.data.success) {
        toast.success(res.data.message);
        setGenerateModalOpen(false);
        setKeyName('');
        setNewlyCreatedKey(res.data.apiKey);
        fetchKeys();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error generating key');
    } finally {
      setGenerateLoading(false);
    }
  };

  const handleRevoke = async (id) => {
    if (!window.confirm('Are you sure you want to revoke this API key? Applications using this key will immediately be denied access.')) return;
    try {
      const res = await api.put(`/api-keys/${id}/revoke`);
      toast.success(res.data.message);
      fetchKeys();
    } catch (err) {
      toast.error('Error revoking key');
    }
  };

  const handleRegenerate = async (id) => {
    if (!window.confirm('Regenerate key? The previous key will be revoked immediately.')) return;
    try {
      const res = await api.post(`/api-keys/${id}/regenerate`);
      toast.success(res.data.message);
      setNewlyCreatedKey(res.data.apiKey);
      fetchKeys();
    } catch (err) {
      toast.error('Error regenerating key');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('API Key copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading your API keys...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">API Key Vault</h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate and manage cryptographic tokens used to authenticate calls to subscribed APIs.
          </p>
        </div>
        <button
          onClick={() => setGenerateModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Generate New API Key
        </button>
      </div>

      {/* Keys Table */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Key Identifier</th>
                <th className="px-5 py-3.5 font-semibold">Masked Value</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Usage Count</th>
                <th className="px-5 py-3.5 font-semibold">Created</th>
                <th className="px-5 py-3.5 font-semibold">Last Used</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {keys.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-500">
                    No API keys found. Generate a key to begin making authenticated requests.
                  </td>
                </tr>
              ) : (
                keys.map((k) => (
                  <tr key={k._id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-white flex items-center gap-2">
                      <Key className="w-3.5 h-3.5 text-brand-400" />
                      <span>{k.name}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-slate-300 text-[11px]">{k.maskedKey}</td>
                    <td className="px-5 py-3.5"><Badge status={k.status} /></td>
                    <td className="px-5 py-3.5 font-mono text-slate-300">{k.usageCount || 0}</td>
                    <td className="px-5 py-3.5 text-slate-400">{new Date(k.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5 text-slate-400">
                      {k.lastUsedAt ? new Date(k.lastUsedAt).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-2">
                      {k.status === 'active' && (
                        <>
                          <button
                            onClick={() => handleRegenerate(k._id)}
                            className="text-brand-400 hover:text-brand-300 font-semibold text-xs"
                          >
                            Roll Key
                          </button>
                          <button
                            onClick={() => handleRevoke(k._id)}
                            className="text-rose-400 hover:text-rose-300 font-semibold text-xs ml-2"
                          >
                            Revoke
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Key Modal */}
      <Modal
        isOpen={generateModalOpen}
        onClose={() => setGenerateModalOpen(false)}
        title="Generate New API Key"
      >
        <form onSubmit={handleGenerateKey} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Key Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Production Web Frontend, Analytics Cron"
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            API keys grant access to subscribed endpoints. Protect this key and never expose it in client-side public bundles.
          </p>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setGenerateModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={generateLoading}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-all"
            >
              {generateLoading ? 'Generating...' : 'Create API Key'}
            </button>
          </div>
        </form>
      </Modal>

      {/* New Key Revealed Modal */}
      {newlyCreatedKey && (
        <Modal
          isOpen={!!newlyCreatedKey}
          onClose={() => setNewlyCreatedKey(null)}
          title="Save Your API Key"
        >
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>
                Please copy your key right now! For your security, this complete raw key will never be displayed again.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 break-all flex items-center justify-between gap-3">
              <span>{newlyCreatedKey.rawKey}</span>
              <button
                onClick={() => copyToClipboard(newlyCreatedKey.rawKey)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <button
              onClick={() => setNewlyCreatedKey(null)}
              className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold"
            >
              I have safely copied my key
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
export default ConsumerApiKeys;
