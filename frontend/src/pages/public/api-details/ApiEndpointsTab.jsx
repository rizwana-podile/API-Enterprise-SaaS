import React from 'react';
import { JsonViewer } from '../../../components/common/JsonViewer';

export const ApiEndpointsTab = ({ apiData }) => {
  if (!apiData.endpoints || apiData.endpoints.length === 0) {
    return <div className="text-center py-12 text-slate-500 text-xs">No endpoints registered yet.</div>;
  }

  return (
    <div className="space-y-6">
      {apiData.endpoints.map((ep) => (
        <div key={ep._id} className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold border ${
                  ep.method === 'GET'
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : ep.method === 'POST'
                    ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                    : ep.method === 'PUT'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {ep.method}
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold text-white">{ep.path}</span>
            </div>
            <span className="text-xs text-slate-400 font-medium">{ep.name}</span>
          </div>

          <p className="text-xs text-slate-300">{ep.description || 'No description provided.'}</p>

          {ep.parameters?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Parameters</h4>
              <div className="rounded-xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Name</th>
                      <th className="px-3 py-2 font-semibold">Type</th>
                      <th className="px-3 py-2 font-semibold">Location</th>
                      <th className="px-3 py-2 font-semibold">Required</th>
                      <th className="px-3 py-2 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                    {ep.parameters.map((p, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/20">
                        <td className="px-3 py-2 font-bold text-brand-300">{p.name}</td>
                        <td className="px-3 py-2 text-slate-400">{p.type}</td>
                        <td className="px-3 py-2 text-slate-400">{p.in}</td>
                        <td className="px-3 py-2">
                          {p.required ? <span className="text-rose-400 font-bold">Yes</span> : <span className="text-slate-500">No</span>}
                        </td>
                        <td className="px-3 py-2 text-slate-300 font-sans">{p.description || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {ep.mockResponse && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Response Example</h4>
              <JsonViewer data={ep.mockResponse} maxHeight="max-h-56" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
export default ApiEndpointsTab;
