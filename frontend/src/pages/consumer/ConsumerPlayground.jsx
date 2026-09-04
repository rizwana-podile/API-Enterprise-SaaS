import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { ApiPlayground } from '../../components/playground/ApiPlayground';
import { Terminal, Layers, Key } from 'lucide-react';

export const ConsumerPlayground = () => {
  const [apis, setApis] = useState([]);
  const [selectedApiId, setSelectedApiId] = useState('');
  const [currentApiData, setCurrentApiData] = useState(null);
  const [userKeys, setUserKeys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const [apisRes, keysRes] = await Promise.all([
          api.get('/apis?limit=50'),
          api.get('/api-keys'),
        ]);

        if (apisRes.data && apisRes.data.data) {
          setApis(apisRes.data.data);
          if (apisRes.data.data.length > 0) {
            setSelectedApiId(apisRes.data.data[0]._id);
          }
        }
        if (keysRes.data && keysRes.data.data) {
          setUserKeys(keysRes.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (selectedApiId) {
      const selectedObj = apis.find((a) => a._id === selectedApiId);
      if (selectedObj) {
        api.get(`/apis/${selectedObj.slug}`)
          .then((res) => {
            if (res.data && res.data.data) setCurrentApiData(res.data.data);
          })
          .catch(console.error);
      }
    }
  }, [selectedApiId, apis]);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading playground environment...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">API Testing Playground</h1>
          <p className="text-xs text-slate-400 mt-1">
            Execute real requests against any marketplace API. Response times and quotas are tracked in real-time.
          </p>
        </div>

        {/* API Selector Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Target API:</label>
          <select
            value={selectedApiId}
            onChange={(e) => setSelectedApiId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-white focus:outline-none focus:border-brand-500"
          >
            {apis.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentApiData ? (
        <ApiPlayground apiData={currentApiData} userKeys={userKeys} />
      ) : (
        <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-12 text-center text-slate-500 text-xs">
          Select an API to begin testing.
        </div>
      )}
    </div>
  );
};
export default ConsumerPlayground;
