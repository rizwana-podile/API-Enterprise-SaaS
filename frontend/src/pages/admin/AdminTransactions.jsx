import React, { useState, useEffect } from 'react';
import { 
  DollarSign, Search, Download, ArrowUpRight, CheckCircle2, 
  XCircle, Clock, RefreshCw, ChevronLeft, ChevronRight, FileText, Eye
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Modal from '../../components/common/Modal';

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [selectedTx, setSelectedTx] = useState(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/transactions', {
        params: { page, limit: 10 }
      });
      setTransactions(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
      setTotalCount(res.data.total || 0);
    } catch (err) {
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [page]);

  // Aggregate stats
  const totalVolume = transactions.reduce((sum, tx) => sum + (tx.amount || 0), 0);
  const totalFee = transactions.reduce((sum, tx) => sum + (tx.platformFee || 0), 0);
  const totalPayout = transactions.reduce((sum, tx) => sum + (tx.providerAmount || 0), 0);

  const filteredTxs = transactions.filter(tx => {
    const q = search.toLowerCase();
    const userEmail = tx.user?.email?.toLowerCase() || '';
    const userName = tx.user?.name?.toLowerCase() || '';
    const apiName = tx.api?.name?.toLowerCase() || '';
    const txId = tx._id?.toLowerCase() || '';
    return userEmail.includes(q) || userName.includes(q) || apiName.includes(q) || txId.includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Platform Ledger & Transactions</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Review all financial activity, payment processing, platform fees, and provider payouts.
          </p>
        </div>
        <button
          onClick={fetchTransactions}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shadow-sm self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Ledger
        </button>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Gross Volume</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">${totalVolume.toFixed(2)}</div>
          <div className="text-xs text-slate-400 mt-1">Across current records</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Platform Take Rate</div>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">${totalFee.toFixed(2)}</div>
          <div className="text-xs text-slate-400 mt-1">10% standard marketplace fee</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Provider Payouts</div>
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">${totalPayout.toFixed(2)}</div>
          <div className="text-xs text-slate-400 mt-1">Net earnings to providers</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Transactions</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">{totalCount}</div>
          <div className="text-xs text-slate-400 mt-1">Lifetime payments</div>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <Search className="w-5 h-5 text-slate-400 ml-2" />
        <input
          type="text"
          placeholder="Search by transaction ID, consumer, or API name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none focus:outline-none text-slate-900 dark:text-white text-sm w-full"
        />
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredTxs.length === 0 ? (
          <div className="text-center py-16">
            <DollarSign className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-50" />
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">No transactions recorded</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              Transactions will appear here when users subscribe to paid API plans.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Tx ID</th>
                  <th className="px-5 py-3.5">Consumer</th>
                  <th className="px-5 py-3.5">Provider / API</th>
                  <th className="px-5 py-3.5">Total ($)</th>
                  <th className="px-5 py-3.5">Platform Fee</th>
                  <th className="px-5 py-3.5">Provider Net</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredTxs.map((tx) => (
                  <tr key={tx._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">
                      {tx._id.slice(-8)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-900 dark:text-white">{tx.user?.name || 'N/A'}</div>
                      <div className="text-xs text-slate-400">{tx.user?.email || 'N/A'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-900 dark:text-white">{tx.api?.name || 'N/A'}</div>
                      <div className="text-xs text-slate-400">By: {tx.provider?.name || tx.provider?.company || 'Provider'}</div>
                    </td>
                    <td className="px-5 py-4 font-bold text-slate-900 dark:text-white">
                      ${tx.amount?.toFixed(2)}
                    </td>
                    <td className="px-5 py-4 font-medium text-emerald-600 dark:text-emerald-400">
                      ${tx.platformFee?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-5 py-4 font-medium text-indigo-600 dark:text-indigo-400">
                      ${tx.providerAmount?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-5 py-4">
                      {tx.status === 'succeeded' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          Succeeded
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          <Clock className="w-3 h-3" />
                          {tx.status}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-400">
                      {new Date(tx.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedTx(tx)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Transaction Details Modal */}
      <Modal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        title="Transaction Receipt & Split"
      >
        {selectedTx && (
          <div className="space-y-4 text-sm">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl space-y-2 border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference ID:</span>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200">{selectedTx._id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Stripe Payment Intent:</span>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200">{selectedTx.stripePaymentIntentId || 'pi_test_simulated'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="capitalize font-semibold text-emerald-600 dark:text-emerald-400">{selectedTx.status}</span>
              </div>
            </div>

            <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-base font-semibold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
                <span>Total Paid by Consumer</span>
                <span>${selectedTx.amount?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-emerald-600 dark:text-emerald-400">
                <span>Platform Commission (10%)</span>
                <span>+${selectedTx.platformFee?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-indigo-600 dark:text-indigo-400">
                <span>Provider Net Payout (90%)</span>
                <span>+${selectedTx.providerAmount?.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg">
                <span className="text-slate-400 block">Consumer:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{selectedTx.user?.name}</span>
                <span className="text-slate-500 block">{selectedTx.user?.email}</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg">
                <span className="text-slate-400 block">Provider:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{selectedTx.provider?.name || 'API Provider'}</span>
                <span className="text-slate-500 block">{selectedTx.provider?.email}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-700 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
export { AdminTransactions };
