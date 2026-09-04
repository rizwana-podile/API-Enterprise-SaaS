import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/common/ProtectedRoute';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { MarketplacePage } from './pages/public/MarketplacePage';
import { ApiDetailsPage } from './pages/public/ApiDetailsPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Consumer Dashboard
import { ConsumerOverview } from './pages/consumer/ConsumerOverview';
import { ConsumerSubscriptions } from './pages/consumer/ConsumerSubscriptions';
import { ConsumerApiKeys } from './pages/consumer/ConsumerApiKeys';
import { ConsumerUsageAnalytics } from './pages/consumer/ConsumerUsageAnalytics';
import { ConsumerBilling } from './pages/consumer/ConsumerBilling';
import { ConsumerFavorites } from './pages/consumer/ConsumerFavorites';
import { ConsumerPlayground } from './pages/consumer/ConsumerPlayground';
import { ConsumerProfile } from './pages/consumer/ConsumerProfile';

// Provider Dashboard
import { ProviderOverview } from './pages/provider/ProviderOverview';
import { ProviderApis } from './pages/provider/ProviderApis';
import { ProviderApiForm } from './pages/provider/ProviderApiForm';
import { ProviderEndpoints } from './pages/provider/ProviderEndpoints';
import { ProviderSubscribers } from './pages/provider/ProviderSubscribers';
import { ProviderRevenue } from './pages/provider/ProviderRevenue';
import { ProviderHealth } from './pages/provider/ProviderHealth';
import { ProviderProfile } from './pages/provider/ProviderProfile';

// Admin Dashboard
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminApprovalQueue } from './pages/admin/AdminApprovalQueue';
import { AdminApis } from './pages/admin/AdminApis';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminSubscriptions } from './pages/admin/AdminSubscriptions';
import { AdminTransactions } from './pages/admin/AdminTransactions';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminReviews } from './pages/admin/AdminReviews';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminProfile } from './pages/admin/AdminProfile';

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="text-7xl font-extrabold text-brand-500 font-mono">404</h1>
        <h2 className="text-2xl font-bold text-white">Page Not Found</h2>
        <p className="text-slate-400 text-sm">
          The page you requested does not exist or has been relocated within the marketplace.
        </p>
        <div className="pt-2">
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all shadow-lg shadow-brand-600/20"
          >
            Return to Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid #1e293b',
            borderRadius: '0.75rem',
            fontSize: '0.875rem',
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/apis/:slug" element={<ApiDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Consumer Dashboard Routes */}
        <Route
          path="/consumer"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerOverview />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/subscriptions"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerSubscriptions />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/api-keys"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerApiKeys />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/consumer/keys" element={<Navigate to="/consumer/api-keys" replace />} />
        <Route
          path="/consumer/usage"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerUsageAnalytics />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/billing"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerBilling />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/favorites"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerFavorites />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/playground"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerPlayground />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/consumer/profile"
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <DashboardLayout>
                <ConsumerProfile />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Provider Dashboard Routes */}
        <Route
          path="/provider"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderOverview />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/apis"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderApis />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/apis/new"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderApiForm />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/apis/:id/edit"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderApiForm />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/apis/:id/endpoints"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderEndpoints />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/subscribers"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderSubscribers />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/revenue"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderRevenue />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/health"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderHealth />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/profile"
          element={
            <ProtectedRoute allowedRoles={['provider']}>
              <DashboardLayout>
                <ProviderProfile />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminOverview />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminUsers />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/approval-queue"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminApprovalQueue />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/admin/approval" element={<Navigate to="/admin/approval-queue" replace />} />
        <Route
          path="/admin/apis"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminApis />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminCategories />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/subscriptions"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminSubscriptions />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/transactions"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminTransactions />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminReports />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reviews"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminReviews />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminSettings />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout>
                <AdminProfile />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}