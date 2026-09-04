import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Layers,
  LayoutDashboard,
  Users,
  CheckSquare,
  FolderTree,
  CreditCard,
  Receipt,
  FileText,
  AlertTriangle,
  MessageSquare,
  Settings,
  User,
  LogOut,
  PlusCircle,
  Activity,
  Key,
  BarChart3,
  Heart,
  Terminal,
  Menu,
  X,
  ShieldAlert,
  ArrowLeft,
} from 'lucide-react';

export const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = user ? user.role : 'consumer';

  const adminNav = [
    { name: 'Admin Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Approval Queue', path: '/admin/approval-queue', icon: CheckSquare },
    { name: 'API Management', path: '/admin/apis', icon: Layers },
    { name: 'Categories', path: '/admin/categories', icon: FolderTree },
    { name: 'Subscriptions', path: '/admin/subscriptions', icon: CreditCard },
    { name: 'Transactions', path: '/admin/transactions', icon: Receipt },
    { name: 'Reports & Complaints', path: '/admin/reports', icon: AlertTriangle },
    { name: 'Reviews Moderation', path: '/admin/reviews', icon: MessageSquare },
    { name: 'Platform Settings', path: '/admin/settings', icon: Settings },
    { name: 'Admin Profile', path: '/admin/profile', icon: User },
  ];

  const providerNav = [
    { name: 'Provider Overview', path: '/provider', icon: LayoutDashboard },
    { name: 'My Published APIs', path: '/provider/apis', icon: Layers },
    { name: 'Create New API', path: '/provider/apis/new', icon: PlusCircle },
    { name: 'Subscribers', path: '/provider/subscribers', icon: Users },
    { name: 'Revenue Analytics', path: '/provider/revenue', icon: Receipt },
    { name: 'API Health Monitor', path: '/provider/health', icon: Activity },
    { name: 'Provider Profile', path: '/provider/profile', icon: User },
  ];

  const consumerNav = [
    { name: 'Consumer Overview', path: '/consumer', icon: LayoutDashboard },
    { name: 'My Subscriptions', path: '/consumer/subscriptions', icon: CreditCard },
    { name: 'API Key Vault', path: '/consumer/api-keys', icon: Key },
    { name: 'Usage Analytics', path: '/consumer/usage', icon: BarChart3 },
    { name: 'Billing & Invoices', path: '/consumer/billing', icon: Receipt },
    { name: 'Saved Favorites', path: '/consumer/favorites', icon: Heart },
    { name: 'API Playground', path: '/consumer/playground', icon: Terminal },
    { name: 'Consumer Profile', path: '/consumer/profile', icon: User },
  ];

  const navItems = role === 'admin' ? adminNav : role === 'provider' ? providerNav : consumerNav;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col ${
          mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        {/* Sidebar Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 flex-shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            {!collapsed && (
              <span className="font-extrabold tracking-tight text-white text-lg truncate">
                Nexus<span className="text-brand-400">API</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Badge Indicator */}
        <div className="p-3">
          <div
            className={`rounded-xl p-2.5 flex items-center gap-2.5 ${
              role === 'admin'
                ? 'bg-purple-500/10 border border-purple-500/20 text-purple-300'
                : role === 'provider'
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300'
                : 'bg-brand-500/10 border border-brand-500/20 text-brand-300'
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                role === 'admin'
                  ? 'bg-purple-400'
                  : role === 'provider'
                  ? 'bg-emerald-400'
                  : 'bg-brand-400'
              }`}
            />
            {!collapsed && (
              <div className="truncate">
                <p className="text-[10px] uppercase font-extrabold tracking-wider opacity-80">
                  {role} Dashboard
                </p>
                <p className="text-xs font-semibold text-white truncate">{user?.name || 'User'}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white font-semibold shadow-lg shadow-brand-600/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800 space-y-1">
          <Link
            to="/marketplace"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Marketplace</span>}
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors text-xs items-center gap-1.5"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="hidden sm:block">
              <span className="text-xs text-slate-500 font-medium">NexusAPI Console /</span>{' '}
              <span className="text-xs text-slate-200 font-semibold capitalize">
                {location.pathname.split('/')[2] || 'Overview'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/marketplace"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-brand-400" /> Browse Marketplace
            </Link>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs uppercase shadow-md">
              {user?.name?.slice(0, 2) || 'U'}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;
