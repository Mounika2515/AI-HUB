import React, { useState, useEffect } from 'react';
import { Bookmark, Sparkles, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import ToolCard from '../components/ToolCard';
import staticToolsFallback from '../data/top_100_ai_tools_2026.json';

export default function Favorites() {
  const { favorites } = useFavorites();
  const [favoriteTools, setFavoriteTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/tools')
      .then(res => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const favs = data.filter(t => favorites.includes(t.id));
          setFavoriteTools(favs);
        } else {
          loadFallback();
        }
        setLoading(false);
      })
      .catch(() => {
        loadFallback();
        setLoading(false);
      });
  }, [favorites]);

  const loadFallback = () => {
    const list = staticToolsFallback.map((t, idx) => {
      const name = t.Tool_Name || t.name || `Tool ${idx + 1}`;
      const cleanSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      const id = cleanSlug ? `${cleanSlug}-${t.Rank || idx + 1}` : `tool-${idx + 1}`;
      return {
        id,
        rank: Number(t.Rank) || (idx + 1),
        name,
        tagline: t.Sub_Category || t.Description || '',
        description: t.Description || '',
        category: t.Primary_Category || 'Productivity',
        pricing: t.Pricing_Model || 'Freemium',
        rating: Number(t.User_Rating) || 4.8,
        agentic_score: Number(t.Agentic_Capability_Score) || 5.0,
        monthly_traffic: Number(t.Monthly_Traffic_Est) || 0,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
        url: `https://www.google.com/search?q=${encodeURIComponent(name + ' AI')}`
      };
    });
    setFavoriteTools(list.filter(t => favorites.includes(t.id)));
  };

  const filtered = favoriteTools.filter(t => 
    !search || t.name.toLowerCase().includes(search.toLowerCase()) || (t.tagline && t.tagline.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3">
            <Bookmark className="w-8 h-8 text-violet-400 fill-violet-400/20" />
            Your Saved Favorites
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Quick access to all artificial intelligence tools you have bookmarked for easy reference.
          </p>
        </div>

        {favoriteTools.length > 0 && (
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search saved tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#141420] border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />
          </div>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="glass-card rounded-2xl p-5 h-48 animate-pulse bg-white/5" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto border border-white/10">
          <div className="p-4 rounded-2xl bg-violet-600/10 border border-violet-500/30 text-violet-400 w-16 h-16 mx-auto flex items-center justify-center">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No Saved Favorites Yet</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Click the bookmark icon on any AI tool card to save it to your personal collection.
          </p>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition-all"
          >
            Explore AI Directory <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
