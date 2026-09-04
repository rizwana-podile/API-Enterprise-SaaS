import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { Layers, Save, Loader2, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProviderApiForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [category, setCategory] = useState('');
  const [baseUrl, setBaseUrl] = useState('https://api.example.com/v1');
  const [version, setVersion] = useState('1.0.0');
  const [authenticationType, setAuthenticationType] = useState('apiKey');
  const [pricingType, setPricingType] = useState('freemium');
  const [tags, setTags] = useState('');
  const [rateLimitPerMinute, setRateLimitPerMinute] = useState(60);
  const [resubmit, setResubmit] = useState(false);

  useEffect(() => {
    // Fetch categories
    api.get('/categories')
      .then((res) => {
        if (res.data && res.data.data) {
          setCategories(res.data.data);
          if (!isEdit && res.data.data.length > 0) {
            setCategory(res.data.data[0]._id);
          }
        }
      })
      .catch(console.error);

    // If Edit, load API details
    if (isEdit) {
      api.get(`/apis/${id}`)
        .then((res) => {
          if (res.data && res.data.data) {
            const a = res.data.data;
            setName(a.name);
            setDescription(a.description);
            setLongDescription(a.longDescription || '');
            setCategory(a.category?._id || a.category);
            setBaseUrl(a.baseUrl);
            setVersion(a.version);
            setAuthenticationType(a.authenticationType);
            setPricingType(a.pricingType);
            setTags(a.tags?.join(', ') || '');
            setRateLimitPerMinute(a.rateLimitPerMinute || 60);
          }
        })
        .catch((err) => {
          toast.error('Failed to load API for editing');
        })
        .finally(() => setFetching(false));
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name,
      description,
      longDescription,
      category,
      baseUrl,
      version,
      authenticationType,
      pricingType,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      rateLimitPerMinute: Number(rateLimitPerMinute),
    };

    if (isEdit && resubmit) {
      payload.resubmit = true;
    }

    try {
      if (isEdit) {
        await api.put(`/provider/apis/${id}`, payload);
        toast.success('API updated successfully!');
      } else {
        await api.post('/provider/apis', payload);
        toast.success('API submitted for Admin Review! Status set to Pending.');
      }
      navigate('/provider/apis');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving API');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading API details...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/provider/apis')}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            {isEdit ? 'Edit API Specification' : 'Publish New API'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Fill in the endpoints and architectural specifications. APIs are reviewed before becoming publicly searchable.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">
            1. Core Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">API Title</label>
              <input
                type="text"
                required
                placeholder="e.g. HyperSpeed DNS API"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Marketplace Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Short Summary Description</label>
            <input
              type="text"
              required
              placeholder="Concise 1-sentence value proposition (under 300 characters)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Full Architectural Documentation (Markdown)</label>
            <textarea
              rows={4}
              placeholder="Detailed capabilities, payload examples, architecture notes..."
              value={longDescription}
              onChange={(e) => setLongDescription(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Technical Specs */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">
            2. Technical Specification
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-300">Base Production URL</label>
              <input
                type="url"
                required
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Version</label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Authentication Method</label>
              <select
                value={authenticationType}
                onChange={(e) => setAuthenticationType(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
              >
                <option value="apiKey">Header API Key (x-api-key)</option>
                <option value="bearer">Bearer Token</option>
                <option value="basic">HTTP Basic</option>
                <option value="none">Open Access (No Key)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Pricing Model</label>
              <select
                value={pricingType}
                onChange={(e) => setPricingType(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
              >
                <option value="freemium">Freemium (Free Tier + Pro Plans)</option>
                <option value="free">100% Free</option>
                <option value="paid">Paid Only</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Rate Limit (req/min)</label>
              <input
                type="number"
                value={rateLimitPerMinute}
                onChange={(e) => setRateLimitPerMinute(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Tags (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. dns, cloud, network, latency"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Resubmit toggle if rejected */}
        {isEdit && (
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              id="resubmit"
              checked={resubmit}
              onChange={(e) => setResubmit(e.target.checked)}
              className="rounded bg-slate-900 border-slate-700 text-brand-600 focus:ring-0"
            />
            <label htmlFor="resubmit" className="text-slate-300 font-semibold cursor-pointer">
              Resubmit this API to Admin Review Queue (Status will become Pending)
            </label>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={() => navigate('/provider/apis')}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isEdit ? 'Update API Specification' : 'Submit for Admin Approval'}
          </button>
        </div>
      </form>
    </div>
  );
};
export default ProviderApiForm;
