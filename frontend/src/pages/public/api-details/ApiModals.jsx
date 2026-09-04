import React from 'react';
import { Modal } from '../../../components/common/Modal';
import { StarRating } from '../../../components/common/StarRating';

export const ApiModals = ({
  apiData,
  subscribeModalOpen,
  setSubscribeModalOpen,
  selectedPlanForCheckout,
  handleSubscribeCheckout,
  checkoutLoading,
  reviewModalOpen,
  setReviewModalOpen,
  reviewRating,
  setReviewRating,
  reviewTitle,
  setReviewTitle,
  reviewComment,
  setReviewComment,
  handleReviewSubmit,
  reviewSubmitting,
  reportModalOpen,
  setReportModalOpen,
  reportReason,
  setReportReason,
  reportDetails,
  setReportDetails,
  handleReportSubmit,
  reportSubmitting,
}) => {
  return (
    <>
      {/* Checkout Modal */}
      <Modal
        isOpen={subscribeModalOpen}
        onClose={() => setSubscribeModalOpen(false)}
        title={`Subscribe to ${apiData?.name}`}
      >
        <form onSubmit={handleSubscribeCheckout} className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{selectedPlanForCheckout?.name} Tier Plan</span>
              <span className="text-base font-extrabold text-brand-400">
                ${selectedPlanForCheckout?.price}/month
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Includes {selectedPlanForCheckout?.requestLimit?.toLocaleString()} requests per billing cycle.
            </p>
          </div>

          {selectedPlanForCheckout?.price > 0 && (
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Payment Details (Stripe Test Sandbox)
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Card Number (4242 4242 4242 4242)"
                  defaultValue="4242 •••• •••• 4242"
                  disabled
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    defaultValue="12 / 28"
                    disabled
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    defaultValue="888"
                    disabled
                    className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                * Simulated Stripe sandbox mode active. Real charges are not incurred.
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setSubscribeModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={checkoutLoading}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg shadow-brand-600/30 transition-all disabled:opacity-50"
            >
              {checkoutLoading
                ? 'Processing Payment...'
                : selectedPlanForCheckout?.price === 0
                ? 'Confirm Free Subscription'
                : `Pay $${selectedPlanForCheckout?.price} & Activate`}
            </button>
          </div>
        </form>
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Write a Review"
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Your Rating</label>
            <div className="flex items-center gap-2">
              <StarRating
                rating={reviewRating}
                readOnly={false}
                onRate={(val) => setReviewRating(val)}
                size="w-6 h-6"
              />
              <span className="text-xs text-slate-400 font-bold ml-2">{reviewRating} Stars</span>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Review Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Incredibly low latency and easy integration"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Detailed Feedback</label>
            <textarea
              required
              rows={4}
              placeholder="Share how you used this API, performance observations, and developer ergonomics..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setReviewModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={reviewSubmitting}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg transition-all"
            >
              {reviewSubmitting ? 'Posting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Report Modal */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Report API Specification"
      >
        <form onSubmit={handleReportSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Reason for Report</label>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
            >
              <option value="broken">Broken API / Endpoint Fails</option>
              <option value="incorrect_docs">Incorrect or Outdated Documentation</option>
              <option value="abuse">Abuse or Security Vulnerability</option>
              <option value="spam">Spam or Misleading Information</option>
              <option value="other">Other Concern</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300">Details</label>
            <textarea
              required
              rows={4}
              placeholder="Describe the issue you encountered so our moderation team can investigate..."
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setReportModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={reportSubmitting}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg transition-all"
            >
              {reportSubmitting ? 'Submitting...' : 'Send Report'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};
export default ApiModals;
