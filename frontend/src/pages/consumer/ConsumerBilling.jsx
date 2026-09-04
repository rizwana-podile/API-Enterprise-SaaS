import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Receipt, Download, ExternalLink, CreditCard } from 'lucide-react';

export const ConsumerBilling = () => {
  const [billingData, setBillingData] = useState({ transactions: [], invoices: [] });
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    const fetchBilling = async () => {
      try {
        const res = await api.get('/billing/history');
        if (res.data && res.data.success) {
          setBillingData(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBilling();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading billing history...</div>;
  }

  const { transactions, invoices } = billingData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Billing & Invoices</h1>
        <p className="text-xs text-slate-400 mt-1">Review subscription transactions, receipts, and invoice records.</p>
      </div>

      {/* Invoices List */}
      <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h3 className="text-sm font-bold text-white">Invoice History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-semibold">Invoice #</th>
                <th className="px-5 py-3 font-semibold">API Product</th>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Amount</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-500">
                    No paid invoices generated yet.
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-3.5 font-mono text-brand-300 font-bold">{inv.invoiceNumber}</td>
                    <td className="px-5 py-3.5 font-bold text-white">{inv.api?.name}</td>
                    <td className="px-5 py-3.5 text-slate-400">{new Date(inv.date).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5 font-extrabold text-white">${inv.amount?.toFixed(2)}</td>
                    <td className="px-5 py-3.5"><Badge status={inv.status} /></td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => setSelectedInvoice(inv)}
                        className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
                      >
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Details Modal */}
      {selectedInvoice && (
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Invoice ${selectedInvoice.invoiceNumber}`}
        >
          <div className="space-y-6 text-xs">
            <div className="flex justify-between pb-4 border-b border-slate-800">
              <div>
                <h4 className="font-extrabold text-white text-base">NexusAPI Marketplace</h4>
                <p className="text-slate-400">Invoice: {selectedInvoice.invoiceNumber}</p>
                <p className="text-slate-400">Date: {new Date(selectedInvoice.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <Badge status={selectedInvoice.status} />
                <p className="font-extrabold text-xl text-brand-400 mt-2">
                  ${selectedInvoice.amount?.toFixed(2)} USD
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-slate-300 uppercase tracking-wider text-[10px]">Billed To:</span>
              <p className="font-semibold text-white">{selectedInvoice.billingDetails?.name || 'Customer'}</p>
              <p className="text-slate-400">{selectedInvoice.billingDetails?.email}</p>
              <p className="text-slate-400">Payment: {selectedInvoice.billingDetails?.paymentMethod}</p>
            </div>

            {selectedInvoice.lineItems?.length > 0 && (
              <div className="space-y-2">
                <span className="font-bold text-slate-300 uppercase tracking-wider text-[10px]">Line Items</span>
                <div className="rounded-xl border border-slate-800 divide-y divide-slate-800 overflow-hidden">
                  {selectedInvoice.lineItems.map((item, idx) => (
                    <div key={idx} className="p-3 flex justify-between items-center bg-slate-950">
                      <div>
                        <p className="font-semibold text-white">{item.description}</p>
                        <span className="text-slate-500">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-mono font-bold text-white">${item.amount?.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors"
            >
              Print / Save PDF
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
export default ConsumerBilling;
