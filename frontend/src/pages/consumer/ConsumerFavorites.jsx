import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Badge } from '../../components/common/Badge';
import { StarRating } from '../../components/common/StarRating';
import { Heart, Trash2, ExternalLink, Play } from 'lucide-react';
import toast from 'react-hot-toast';

export const ConsumerFavorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const res = await api.get('/favorites');
      if (res.data && res.data.success) {
        setFavorites(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (apiId) => {
    try {
      await api.post(`/favorites/toggle/${apiId}`);
      toast.success('Removed from favorites');
      setFavorites(favorites.filter((f) => f._id !== apiId));
    } catch (err) {
      toast.error('Error removing favorite');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-xs text-slate-400">Loading your favorites...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Saved Favorites</h1>
        <p className="text-xs text-slate-400 mt-1">Quick access to your bookmarked API services.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <Heart className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No saved favorites yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Browse the marketplace and click the heart icon on any API to bookmark it here.
          </p>
          <Link to="/marketplace" className="inline-block px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold">
            Explore APIs
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((apiItem) => (
            <div
              key={apiItem._id}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base">
                      {apiItem.name.slice(0, 1)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white line-clamp-1">{apiItem.name}</h3>
                      <p className="text-[11px] text-slate-400">{apiItem.category?.name || 'API'}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemove(apiItem._id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{apiItem.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <StarRating rating={apiItem.averageRating} size="w-3 h-3" />
                  <span className="font-bold text-white">{apiItem.averageRating?.toFixed(1) || '5.0'}</span>
                </div>
                <Link
                  to={`/api/${apiItem.slug}`}
                  className="font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
                >
                  View Details &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default ConsumerFavorites;
