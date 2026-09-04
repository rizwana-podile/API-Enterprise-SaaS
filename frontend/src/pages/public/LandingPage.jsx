import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import {
  Layers,
  Search,
  ArrowRight,
  Zap,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Globe,
  Code2,
  CheckCircle2,
  Star,
  Users,
  Terminal,
  Activity,
  ChevronRight,
} from 'lucide-react';
import { StarRating } from '../../components/common/StarRating';
import { Badge } from '../../components/common/Badge';

export const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [featuredApis, setFeaturedApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [catRes, featRes] = await Promise.all([
          api.get('/categories'),
          api.get('/apis/featured'),
        ]);
        if (catRes.data && catRes.data.data) setCategories(catRes.data.data);
        if (featRes.data && featRes.data.data) setFeaturedApis(featRes.data.data);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/marketplace');
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-500/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            NexusAPI v2.0 Live Marketplace Platform
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
            Discover, Test & Monetize <br />
            <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Production-Ready APIs
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The modern SaaS marketplace connecting elite API providers with developers worldwide. Instant sandbox testing, unified billing, and guaranteed sub-second latency.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto">
            <div className="relative flex items-center p-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-xl group focus-within:border-brand-500 transition-all">
              <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search weather, computer vision, crypto tickers, geocoding..."
                className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold transition-all shadow-lg shadow-brand-600/30 flex items-center gap-1.5 flex-shrink-0"
              >
                Search APIs <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Category Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="text-xs text-slate-500 font-medium">Popular:</span>
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat._id}
                to={`/marketplace?category=${cat.slug}`}
                className="text-xs px-3 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Live Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
          <div className="text-center space-y-1">
            <h3 className="text-3xl font-extrabold text-white tracking-tight">1.2M+</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Monthly API Calls</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl font-extrabold text-brand-400 tracking-tight">99.99%</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Uptime SLA</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl font-extrabold text-white tracking-tight">&lt; 45ms</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Average Latency</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl font-extrabold text-emerald-400 tracking-tight">100%</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Verified Endpoints</p>
          </div>
        </div>
      </section>

      {/* Featured APIs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Featured Marketplace APIs</h2>
            <p className="text-sm text-slate-400 mt-1">High-throughput, enterprise-ready APIs approved by our engineering team.</p>
          </div>
          <Link
            to="/marketplace"
            className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1 group"
          >
            Explore all {categories.length}+ categories <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredApis.map((apiItem) => (
            <Link
              key={apiItem._id}
              to={`/api/${apiItem.slug}`}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col justify-between hover:border-brand-500/50 hover:bg-slate-900/80 transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {apiItem.name.slice(0, 1)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-1">
                        {apiItem.name}
                      </h3>
                      <p className="text-xs text-slate-500">by {apiItem.provider?.company || apiItem.provider?.name || 'Verified Provider'}</p>
                    </div>
                  </div>
                  <Badge status={apiItem.pricingType} />
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {apiItem.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {apiItem.tags?.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 mt-5 pt-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <StarRating rating={apiItem.averageRating} size="w-3.5 h-3.5" />
                  <span className="font-bold text-slate-200">{apiItem.averageRating?.toFixed(1) || '5.0'}</span>
                  <span className="text-slate-500">({apiItem.reviewCount || 0})</span>
                </div>
                <span className="font-semibold text-brand-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  View API &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works: Dual Flows */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Engineered for Providers & Consumers</h2>
          <p className="text-sm text-slate-400">Everything needed to deploy, test, document, and scale developer software.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Developers */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-brand-500/10 text-brand-400 text-xs font-bold">
              <Terminal className="w-4 h-4" /> For API Consumers
            </div>
            <h3 className="text-2xl font-bold text-white">Find & Integrate APIs in Minutes</h3>
            <ul className="space-y-4 text-xs text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span><strong>Instant Sandbox Playground:</strong> Test parameters, inspect headers, and debug JSON payloads without writing code.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span><strong>Unified Key Vault:</strong> Generate, mask, and revoke secure cryptographic API keys anytime.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span><strong>Transparent Quotas & Billing:</strong> Real-time consumption tracking with clear rate limit policies.</span>
              </li>
            </ul>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all"
            >
              Start Exploring APIs &rarr;
            </Link>
          </div>

          {/* For Providers */}
          <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold">
              <TrendingUp className="w-4 h-4" /> For API Providers
            </div>
            <h3 className="text-2xl font-bold text-white">Publish, Monetize & Monitor</h3>
            <ul className="space-y-4 text-xs text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Automated Approval Workflow:</strong> Submit API specs, documentation, and pricing for fast marketplace certification.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Custom Multi-Tier Pricing:</strong> Define Free, Pro, and Enterprise monthly subscription plans.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Real-Time Analytics & Payouts:</strong> Track daily request volume, error rates, subscribers, and net revenue.</span>
              </li>
            </ul>
            <Link
              to="/register?role=provider"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/20"
            >
              Publish Your API Now &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-900/50 via-indigo-900/40 to-slate-900 border border-brand-500/30 p-8 sm:p-12 text-center space-y-6 overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Accelerate Your Development?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Join thousands of developers using NexusAPI to discover reliable APIs and launch software faster.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/register"
                className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-500/25 transition-all"
              >
                Create Free Account
              </Link>
              <Link
                to="/marketplace"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm transition-all"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default LandingPage;
