import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { JsonViewer } from '../common/JsonViewer';
import { Play, Loader2, Clock, CheckCircle2, AlertCircle, Plus, Trash2, Key } from 'lucide-react';
import toast from 'react-hot-toast';

export const ApiPlayground = ({ apiData, defaultEndpoint, userKeys = [] }) => {
  const endpoints = apiData?.endpoints || [];
  const [selectedEndpoint, setSelectedEndpoint] = useState(defaultEndpoint || endpoints[0] || null);

  const [method, setMethod] = useState(selectedEndpoint?.method || 'GET');
  const [path, setPath] = useState(selectedEndpoint?.path || '/');
  const [activeTab, setActiveTab] = useState('params'); // 'params' | 'headers' | 'body'

  // Parameters list [{ key, value }]
  const [params, setParams] = useState([]);
  // Headers list [{ key, value }]
  const [headers, setHeaders] = useState([{ key: 'Content-Type', value: 'application/json' }]);
  // Body JSON string
  const [body, setBody] = useState('');
  // API Key selection
  const [selectedKey, setSelectedKey] = useState('');

  // Execution state
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  // When selected endpoint changes, populate defaults
  useEffect(() => {
    if (selectedEndpoint) {
      setMethod(selectedEndpoint.method || 'GET');
      setPath(selectedEndpoint.path || '/');

      // Populate parameters
      if (selectedEndpoint.parameters && selectedEndpoint.parameters.length > 0) {
        setParams(
          selectedEndpoint.parameters.map((p) => ({
            key: p.name,
            value: p.defaultValue || '',
          }))
        );
      } else {
        setParams([]);
      }

      // Populate body
      if (selectedEndpoint.requestBody) {
        setBody(JSON.stringify(selectedEndpoint.requestBody, null, 2));
      } else {
        setBody('');
      }

      setResponse(null);
    }
  }, [selectedEndpoint]);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);

    // Convert params array to object
    const paramObj = {};
    params.forEach((p) => {
      if (p.key && p.key.trim()) paramObj[p.key.trim()] = p.value;
    });

    // Convert headers array to object
    const headerObj = {};
    headers.forEach((h) => {
      if (h.key && h.key.trim()) headerObj[h.key.trim()] = h.value;
    });

    // Parse body if present
    let parsedBody = null;
    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      try {
        parsedBody = JSON.parse(body);
      } catch (err) {
        toast.error('Invalid JSON in Request Body');
        setLoading(false);
        return;
      }
    }

    try {
      const res = await api.post('/playground/execute', {
        apiId: apiData._id,
        endpointId: selectedEndpoint ? selectedEndpoint._id : null,
        method,
        path,
        parameters: paramObj,
        headers: headerObj,
        body: parsedBody,
        apiKey: selectedKey,
      });

      setResponse(res.data);
      if (res.data.statusCode >= 200 && res.data.statusCode < 400) {
        toast.success(`Request successful (${res.data.responseTimeMs}ms)`);
      } else {
        toast.error(`Returned HTTP ${res.data.statusCode}`);
      }
    } catch (err) {
      const errData = err.response ? err.response.data : null;
      if (err.response && err.response.status === 429) {
        toast.error('Rate Limit / Quota Exceeded');
        setResponse({
          statusCode: 429,
          statusText: 'Too Many Requests',
          responseTimeMs: 12,
          headers: { 'content-type': 'application/json' },
          data: errData || { success: false, message: 'API usage limit exceeded for your current plan tier.' },
        });
      } else {
        toast.error(errData?.message || 'Execution error');
        setResponse({
          statusCode: err.response?.status || 500,
          statusText: err.response?.statusText || 'Error',
          responseTimeMs: 0,
          headers: {},
          data: errData || { error: err.message },
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const addParam = () => setParams([...params, { key: '', value: '' }]);
  const removeParam = (idx) => setParams(params.filter((_, i) => i !== idx));
  const updateParam = (idx, field, val) => {
    const updated = [...params];
    updated[idx][field] = val;
    setParams(updated);
  };

  const addHeader = () => setHeaders([...headers, { key: '', value: '' }]);
  const removeHeader = (idx) => setHeaders(headers.filter((_, i) => i !== idx));
  const updateHeader = (idx, field, val) => {
    const updated = [...headers];
    updated[idx][field] = val;
    setHeaders(updated);
  };

  const getMethodBadgeColor = (m) => {
    switch (m) {
      case 'GET': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'POST': return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
      case 'PUT': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'DELETE': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default: return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-6">
      {/* Top Controls: Endpoint selector & Method Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Select Endpoint to Test:
          </label>
          {endpoints.length > 0 && (
            <select
              value={selectedEndpoint?._id || ''}
              onChange={(e) => {
                const ep = endpoints.find((x) => x._id === e.target.value);
                if (ep) setSelectedEndpoint(ep);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200 focus:outline-none focus:border-brand-500"
            >
              {endpoints.map((ep) => (
                <option key={ep._id} value={ep._id}>
                  {ep.method} {ep.path} - {ep.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* URL Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-bold uppercase text-brand-400 focus:outline-none"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
          </select>

          <div className="flex-1 flex items-center px-3 text-xs font-mono text-slate-300 overflow-x-auto">
            <span className="text-slate-500 mr-1">{apiData?.baseUrl || 'https://api.example.com'}</span>
            <input
              type="text"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              className="bg-transparent border-none text-white font-mono focus:outline-none flex-1"
            />
          </div>

          <button
            onClick={handleSend}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs transition-all shadow-lg shadow-brand-600/25 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
            {loading ? 'Sending...' : 'Send Request'}
          </button>
        </div>
      </div>

      {/* Tabs: Params, Headers, Body */}
      <div>
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('params')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'params' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Query Parameters ({params.length})
          </button>
          <button
            onClick={() => setActiveTab('headers')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'headers' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Headers ({headers.length})
          </button>
          {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
            <button
              onClick={() => setActiveTab('body')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'body' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              JSON Body
            </button>
          )}
        </div>

        {/* Tab Contents */}
        <div className="mt-3">
          {activeTab === 'params' && (
            <div className="space-y-2">
              {params.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Parameter name (e.g. city)"
                    value={p.key}
                    onChange={(e) => updateParam(idx, 'key', e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g. Hyderabad)"
                    value={p.value}
                    onChange={(e) => updateParam(idx, 'value', e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                  />
                  <button
                    onClick={() => removeParam(idx)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addParam}
                className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-medium pt-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Query Parameter
              </button>
            </div>
          )}

          {activeTab === 'headers' && (
            <div className="space-y-2">
              {headers.map((h, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Header Name"
                    value={h.key}
                    onChange={(e) => updateHeader(idx, 'key', e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Header Value"
                    value={h.value}
                    onChange={(e) => updateHeader(idx, 'value', e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500 font-mono"
                  />
                  <button
                    onClick={() => removeHeader(idx)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addHeader}
                className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-medium pt-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Request Header
              </button>
            </div>
          )}

          {activeTab === 'body' && (
            <div>
              <textarea
                rows={5}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder='{"query": "data"}'
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-emerald-300 focus:outline-none focus:border-brand-500 leading-relaxed"
              />
            </div>
          )}
        </div>
      </div>

      {/* Response Panel */}
      {response && (
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Response:</span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                  response.statusCode >= 200 && response.statusCode < 300
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {response.statusCode >= 200 && response.statusCode < 300 ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5" />
                )}
                {response.statusCode} {response.statusText}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <strong className="text-white">{response.responseTimeMs} ms</strong>
              </span>
            </div>
          </div>

          {/* Formatted JSON output */}
          <JsonViewer data={response.data} />
        </div>
      )}
    </div>
  );
};
export default ApiPlayground;
