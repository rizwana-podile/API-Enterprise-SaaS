import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { CheckSquare, CheckCircle2, XCircle, ExternalLink, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminApprovalQueue = () => {
  const [pendingApis, setPendingApis] = useState([]);
  const [loading, setLoading] = useState(true);

  // Reject Modal State
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedApiForReject, setSelectedApiForReject] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchQueue = async () => {
    try {
      const res = await api.get('/admin/apis?status=pending');
      if (res.data && res.data.success) {
        setPendingApis(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load pending queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleApprove = async (apiItem) => {
    if (!window.confirm(`Approve "${apiItem.name}" and publish it live to the marketplace?`)) return;

    setActionLoading(true);
    try {
      const res = await api.put(`/admin/apis/${apiItem._id}/approve`);
      toast.success(res.data.message || 'API approved and published live!');
      fetchQueue();
    } catch (err) {
      toast.error('Error approving API');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (e) => {
    e.preventDefault();
    if (!rejectionReason.trim()) {
      toast.error('Please enter a rejection reason');
      return;
    }

    setActionLoading(true);
    try {
      const res = await api.put(`/admin/apis/${selectedApiForReject._id}/reject`, {
        reason: rejectionReason,
      });
      toast.success(res.data.message || 'API rejected');
      setRejectModalOpen(false);
      setRejectionReason('');
      fetchQueue();
    } catch (err) {
      toast.error('Error rejecting API');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading pending API queue...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">API Approval Queue</h1>
        <p className="text-xs text-slate-400 mt-1">
          Review newly submitted and updated API specifications before certifying them for marketplace visibility.
        </p>
      </div>

      {pendingApis.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-base font-bold text-white">All caught up!</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            There are currently zero APIs awaiting review in the moderation queue.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingApis.map((a) => (
            <div
              key={a._id}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-3 max-w-3xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base">
                    {a.name.slice(0, 1)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{a.name}</h3>
                    <p className="text-xs text-slate-400">
                      by <strong className="text-white">{a.provider?.company || a.provider?.name || 'Provider'}</strong> ({a.provider?.email})
                    </p>
                  </div>
                  <Badge status="pending" />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{a.description}</p>

                <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                  <span>Category: <strong className="text-slate-200 font-sans">{a.category?.name}</strong></span>
                  <span>Base URL: <strong className="text-brand-300">{a.baseUrl}</strong></span>
                  <span>Auth: <strong className="text-slate-200">{a.authenticationType}</strong></span>
                  <span>Pricing: <strong className="text-slate-200">{a.pricingType}</strong></span>
                </div>
              </div>

              {/* Approval Actions */}
              <div className="flex items-center gap-2.5 flex-shrink-0 self-end lg:self-center">
                <button
                  disabled={actionLoading}
                  onClick={() => handleApprove(a)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve & Publish
                </button>
                <button
                  disabled={actionLoading}
                  onClick={() => {
                    setSelectedApiForReject(a);
                    setRejectionReason('');
                    setRejectModalOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-300 font-bold text-xs border border-slate-700 transition-all disabled:opacity-50"
                >
                  Reject API
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rejection Modal with Reason input */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title={`Reject API: ${selectedApiForReject?.name}`}
      >
        <form onSubmit={handleReject} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">
              Reason for Rejection (Visible to Provider)
            </label>
            <textarea
              required
              rows={4}
              placeholder="e.g. Please clarify your rate limit policy and provide valid sample response data in the endpoint documentation..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <p className="text-xs text-slate-400">
            The provider will be notified of this reason and allowed to update the API specification before resubmitting.
          </p>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setRejectModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={actionLoading}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50"
            >
              Confirm Rejection
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default AdminApprovalQueue;
