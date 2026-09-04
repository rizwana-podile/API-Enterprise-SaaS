import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../../services/api';
import {
  Search,
  Filter,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Layers,
  Star,
  ExternalLink,
  Shield,
  Clock,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { StarRating } from '../../components/common/StarRating';
import { Badge } from '../../components/common/Badge';

export const MarketplacePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [apis, setApis] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [pricing, setPricing] = useState(searchParams.get('pricing') || 'all');
  const [rating, setRating] = useState(searchParams.get('rating') || 'all');
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        if (res.data && res.data.data) {
          setCategories(res.data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch APIs whenever filters change
  useEffect(() => {
    const fetchApis = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 9, sort };
        if (search) params.search = search;
        if (category && category !== 'all') params.category = category;
        if (pricing && pricing !== 'all') params.pricing = pricing;
        if (rating && rating !== 'all') params.rating = rating;

        const res = await api.get('/apis', { params });
        if (res.data && res.data.success) {
          setApis(res.data.data);
          setTotalPages(res.data.totalPages || 1);
          setTotalCount(res.data.total || 0);
        }
      } catch (err) {
        console.error('Failed to load marketplace APIs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApis();
  }, [search, category, pricing, rating, sort, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setPricing('all');
    setRating('all');
    setSort('popular');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">API Marketplace</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Explore {totalCount} verified developer APIs with interactive documentation and instant sandbox execution.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, tag, or description..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
        </form>
      </div>

      {/* Main Layout: Sidebar Filters + API Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="space-y-6 rounded-2xl bg-slate-900/60 border border-slate-800 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-brand-400" /> Filters
            </span>
            <button
              onClick={resetFilters}
              className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
            >
              Reset All
            </button>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300">Category</label>
            <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
              <button
                onClick={() => { setCategory('all'); setPage(1); }}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  category === 'all'
                    ? 'bg-brand-600 text-white font-semibold'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>All Categories</span>
                <span>{totalCount}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => { setCategory(cat.slug); setPage(1); }}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                    category === cat.slug
                      ? 'bg-brand-600 text-white font-semibold'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10px] opacity-70 ml-2">{cat.apiCount || 0}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Filter */}
          <div className="space-y-2 pt-3 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-300">Pricing Model</label>
            <div className="grid grid-cols-3 gap-1">
              {['all', 'free', 'paid'].map((p) => (
                <button
                  key={p}
                  onClick={() => { setPricing(p); setPage(1); }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    pricing === p
                      ? 'bg-slate-800 text-white border border-brand-500'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2 pt-3 border-t border-slate-800">
            <label className="text-xs font-bold text-slate-300">Minimum Rating</label>
            <div className="space-y-1">
              {[
                { label: 'All Ratings', value: 'all' },
                { label: '4.5 & above', value: '4.5' },
                { label: '4.0 & above', value: '4.0' },
              ].map((r) => (
                <button
                  key={r.value}
                  onClick={() => { setRating(r.value); setPage(1); }}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                    rating === r.value
                      ? 'bg-slate-800 text-white font-semibold'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* API Cards Grid & Sorting Header */}
        <div className="lg:col-span-3 space-y-6">
          {/* Sort bar */}
          <div className="flex items-center justify-between bg-slate-900/40 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-400">
            <span>Showing {apis.length} of {totalCount} APIs</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-300">Sort By:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rating</option>
                <option value="newest">Newest First</option>
                <option value="name">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-12">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 rounded-2xl bg-slate-900/40 animate-pulse border border-slate-800" />
              ))}
            </div>
          ) : apis.length === 0 ? (
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800 p-12 text-center space-y-4">
              <Layers className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-white">No APIs match your filters</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try clearing search terms or selecting another category.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apis.map((apiItem) => (
                <Link
                  key={apiItem._id}
                  to={`/api/${apiItem.slug}`}
                  className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex flex-col justify-between hover:border-brand-500/50 hover:bg-slate-900/90 transition-all group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                          {apiItem.name.slice(0, 1)}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors line-clamp-1">
                            {apiItem.name}
                          </h3>
                          <p className="text-[11px] text-slate-500">{apiItem.category?.name || 'Developer API'}</p>
                        </div>
                      </div>
                      <Badge status={apiItem.pricingType} />
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {apiItem.description}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {apiItem.tags?.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-800/80 mt-5 pt-3.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={apiItem.averageRating} size="w-3 h-3" />
                      <span className="font-bold text-slate-200 text-xs">
                        {apiItem.averageRating?.toFixed(1) || '5.0'}
                      </span>
                      <span className="text-[10px] text-slate-500">({apiItem.reviewCount || 0})</span>
                    </div>

                    <span className="font-semibold text-brand-400 text-xs group-hover:translate-x-0.5 transition-transform">
                      View Details &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors"
              >
                Previous
              </button>
              <span className="text-xs text-slate-400 px-3">
                Page <strong className="text-white">{page}</strong> of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default MarketplacePage;
