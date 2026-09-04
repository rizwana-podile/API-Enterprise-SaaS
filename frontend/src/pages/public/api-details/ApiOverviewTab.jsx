import React from 'react';

export const ApiOverviewTab = ({ apiData }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-4">
          <h3 className="text-base font-bold text-white">About {apiData.name}</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {apiData.longDescription || apiData.description}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-3">
          <h3 className="text-base font-bold text-white">Authentication</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            This API enforces authentication using{' '}
            <strong className="text-brand-400 uppercase font-mono">{apiData.authenticationType}</strong>.
            Include your API key in request headers as shown below:
          </p>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-emerald-300">
            x-api-key: ak_live_your_secret_api_key_here
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">API Specifications</h3>
          <dl className="space-y-3 text-xs">
            <div className="flex justify-between pb-2 border-b border-slate-800">
              <dt className="text-slate-500">Base URL</dt>
              <dd className="font-mono text-brand-300 truncate max-w-[180px]">{apiData.baseUrl}</dd>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-800">
              <dt className="text-slate-500">Category</dt>
              <dd className="text-white font-medium">{apiData.category?.name || 'General'}</dd>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-800">
              <dt className="text-slate-500">Rate Limit</dt>
              <dd className="text-white font-medium">{apiData.rateLimitPerMinute || 60} req/min</dd>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-800">
              <dt className="text-slate-500">Service Status</dt>
              <dd className="text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {apiData.healthStatus || 'Online'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};
export default ApiOverviewTab;
