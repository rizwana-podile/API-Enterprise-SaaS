import React, { useState, useEffect } from 'react';
import { 
  Settings, Save, Shield, Percent, Mail, AlertTriangle, 
  ToggleLeft, ToggleRight, CheckCircle2, RefreshCw
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    marketplaceName: 'NexusAPI Marketplace',
    supportEmail: 'support@nexusapi.io',
    commissionRatePercentage: 10,
    sandboxMode: true,
    maintenanceMode: false,
    allowedRegistrations: true
  });

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/settings');
      if (res.data.data) {
        setSettings(res.data.data);
      }
    } catch (err) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await api.put('/admin/settings', settings);
      toast.success(res.data.message || 'Platform settings updated successfully');
      if (res.data.data) {
        setSettings(res.data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Platform Settings</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Configure global marketplace parameters, commission take-rates, and system controls.
          </p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors shadow-sm self-start sm:self-auto disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Marketplace Identity Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            General Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Marketplace Name
              </label>
              <input
                type="text"
                required
                value={settings.marketplaceName || ''}
                onChange={(e) => setSettings({ ...settings, marketplaceName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Support Email
              </label>
              <input
                type="email"
                required
                value={settings.supportEmail || ''}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Financial & Monetization Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Percent className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Monetization & Commission Rate
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Define the percentage fee retained by the platform on every paid API subscription. Providers receive the remaining balance.
          </p>

          <div className="max-w-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Platform Take Rate
              </span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                {settings.commissionRatePercentage}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={settings.commissionRatePercentage || 0}
              onChange={(e) => setSettings({ ...settings, commissionRatePercentage: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span>0% (Free Platform)</span>
              <span>25%</span>
              <span>50% (Max)</span>
            </div>
          </div>
        </div>

        {/* Operational & Security Switches */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            System Controls & Switches
          </h2>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {/* Sandbox Mode */}
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Sandbox Mode</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Simulates Stripe transactions and allows playground testing without real charges.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, sandboxMode: !settings.sandboxMode })}
                className="text-indigo-600 dark:text-indigo-400 focus:outline-none"
              >
                {settings.sandboxMode ? (
                  <ToggleRight className="w-10 h-10" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400" />
                )}
              </button>
            </div>

            {/* Public Registrations */}
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">Allow User Registrations</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Allows new consumers and providers to sign up directly through the registration page.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, allowedRegistrations: !settings.allowedRegistrations })}
                className="text-indigo-600 dark:text-indigo-400 focus:outline-none"
              >
                {settings.allowedRegistrations ? (
                  <ToggleRight className="w-10 h-10" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400" />
                )}
              </button>
            </div>

            {/* Maintenance Mode */}
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-sm text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Maintenance Mode
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  When enabled, non-admin visitors will see a maintenance notice.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                className="text-rose-600 focus:outline-none"
              >
                {settings.maintenanceMode ? (
                  <ToggleRight className="w-10 h-10 text-rose-600" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
export { AdminSettings };
