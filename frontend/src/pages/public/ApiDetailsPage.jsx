import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Layers, FileCode, CreditCard, Terminal, MessageSquare } from 'lucide-react';
import { ApiHeader } from './api-details/ApiHeader';
import { ApiOverviewTab } from './api-details/ApiOverviewTab';
import { ApiEndpointsTab } from './api-details/ApiEndpointsTab';
import { ApiPricingTab } from './api-details/ApiPricingTab';
import { ApiReviewsTab } from './api-details/ApiReviewsTab';
import { ApiModals } from './api-details/ApiModals';
import { ApiPlayground } from '../../components/playground/ApiPlayground';
import toast from 'react-hot-toast';

export const ApiDetailsPage = () => {
  const { slug } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const [isFavorited, setIsFavorited] = useState(false);
  const [userSubscription, setUserSubscription] = useState(null);
  const [userKeys, setUserKeys] = useState([]);

  // Modals
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('broken');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);

  const fetchApiDetails = async () => {
    try {
      const res = await api.get(`/apis/${slug}`);
      if (res.data && res.data.success) {
        setApiData(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load API details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApiDetails();
  }, [slug]);

  useEffect(() => {
    if (isAuthenticated && apiData) {
      api.get(`/favorites/check/${apiData._id}`)
        .then((res) => setIsFavorited(res.data.isFavorited))
        .catch(() => {});

      api.get(`/subscriptions/check/${apiData._id}`)
        .then((res) => {
          if (res.data && res.data.isSubscribed) {
            setUserSubscription(res.data.subscription);
          }
        })
        .catch(() => {});

      api.get('/api-keys')
        .then((res) => {
          if (res.data && res.data.data) setUserKeys(res.data.data);
        })
        .catch(() => {});
    }
  }, [isAuthenticated, apiData]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save favorites');
      navigate('/login');
      return;
    }
    try {
      const res = await api.post(`/favorites/toggle/${apiData._id}`);
      setIsFavorited(res.data.isFavorited);
      toast.success(res.data.message);
    } catch (err) {
      toast.error('Error toggling favorite');
    }
  };

  const handleSubscribeCheckout = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to subscribe');
      navigate('/login');
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await api.post('/subscriptions/subscribe', {
        apiId: apiData._id,
        planId: selectedPlanForCheckout._id,
        paymentMethod: 'Credit Card (Stripe Sandbox)',
      });

      if (res.data && res.data.success) {
        toast.success(res.data.message);
        setUserSubscription(res.data.data);
        setSubscribeModalOpen(false);
        fetchApiDetails();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setReviewSubmitting(true);
    try {
      const res = await api.post('/reviews', {
        apiId: apiData._id,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment,
      });
      toast.success(res.data.message || 'Review posted!');
      setReviewModalOpen(false);
      setReviewTitle('');
      setReviewComment('');
      fetchApiDetails();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setReportSubmitting(true);
    try {
      await api.post('/reports', {
        apiId: apiData._id,
        reason: reportReason,
        details: reportDetails,
      });
      toast.success('Report submitted. Our moderation team will investigate.');
      setReportModalOpen(false);
      setReportDetails('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setReportSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-10 h-10 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading API specifications and endpoints...</p>
      </div>
    );
  }

  if (!apiData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">API Not Found</h2>
        <Link to="/marketplace" className="text-brand-400 text-xs font-semibold">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <ApiHeader
        apiData={apiData}
        userSubscription={userSubscription}
        isFavorited={isFavorited}
        onToggleFavorite={handleToggleFavorite}
        onOpenSubscribe={() => {
          setSelectedPlanForCheckout(apiData.plans?.[0] || null);
          setSubscribeModalOpen(true);
        }}
        onOpenReport={() => setReportModalOpen(true)}
      />

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-1 text-xs sm:text-sm font-semibold">
        {[
          { id: 'overview', label: 'Overview', icon: Layers },
          { id: 'endpoints', label: `Endpoints (${apiData.endpoints?.length || 0})`, icon: FileCode },
          { id: 'pricing', label: `Pricing Plans (${apiData.plans?.length || 0})`, icon: CreditCard },
          { id: 'playground', label: 'Live Playground', icon: Terminal },
          { id: 'reviews', label: `Reviews (${apiData.reviews?.length || 0})`, icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-slate-900 text-brand-400 border border-slate-800 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === 'overview' && <ApiOverviewTab apiData={apiData} />}
      {activeTab === 'endpoints' && <ApiEndpointsTab apiData={apiData} />}
      {activeTab === 'pricing' && (
        <ApiPricingTab
          apiData={apiData}
          userSubscription={userSubscription}
          onSelectPlan={(plan) => {
            setSelectedPlanForCheckout(plan);
            setSubscribeModalOpen(true);
          }}
        />
      )}
      {activeTab === 'playground' && <ApiPlayground apiData={apiData} userKeys={userKeys} />}
      {activeTab === 'reviews' && (
        <ApiReviewsTab
          apiData={apiData}
          onOpenWriteReview={() => {
            if (!isAuthenticated) {
              toast.error('Please sign in to write a review');
              navigate('/login');
              return;
            }
            setReviewModalOpen(true);
          }}
        />
      )}

      {/* Modals */}
      <ApiModals
        apiData={apiData}
        subscribeModalOpen={subscribeModalOpen}
        setSubscribeModalOpen={setSubscribeModalOpen}
        selectedPlanForCheckout={selectedPlanForCheckout}
        handleSubscribeCheckout={handleSubscribeCheckout}
        checkoutLoading={checkoutLoading}
        reviewModalOpen={reviewModalOpen}
        setReviewModalOpen={setReviewModalOpen}
        reviewRating={reviewRating}
        setReviewRating={setReviewRating}
        reviewTitle={reviewTitle}
        setReviewTitle={setReviewTitle}
        reviewComment={reviewComment}
        setReviewComment={setReviewComment}
        handleReviewSubmit={handleReviewSubmit}
        reviewSubmitting={reviewSubmitting}
        reportModalOpen={reportModalOpen}
        setReportModalOpen={setReportModalOpen}
        reportReason={reportReason}
        setReportReason={setReportReason}
        reportDetails={reportDetails}
        setReportDetails={setReportDetails}
        handleReportSubmit={handleReportSubmit}
        reportSubmitting={reportSubmitting}
      />
    </div>
  );
};
export default ApiDetailsPage;
