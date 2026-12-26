import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Star, Bookmark, ThumbsUp, Sparkles, ArrowUpRight, Zap, Users, ExternalLink } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import ToolIcon from './ToolIcon';

export default function ToolCard({ tool }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(tool.id);
  const [upvotes, setUpvotes] = useState(tool.upvotes || 0);
  const [hasUpvoted, setHasUpvoted] = useState(false);

  // Navigate to tool detail page when clicking anywhere on the card
  const handleCardClick = (e) => {
    // If clicked on an interactive button or link, don't double navigate
    if (e.target.closest('button') || e.target.closest('a')) {
      return;
    }
    navigate(`/tool/${tool.id}`);
  };

  const handleUpvote = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!hasUpvoted) {
      setUpvotes(prev => prev + 1);
      setHasUpvoted(true);
      fetch(`/api/tools/${tool.id}/upvote`, { method: 'POST' }).catch(() => {});
    }
  };

  const handleToggleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(tool.id);
  };

  const getPricingBadgeColor = (pricing) => {
    switch (pricing) {
      case 'Free': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Freemium': return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
      case 'Paid': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default: return 'bg-slate-500/15 text-slate-400 border-slate-500/30';
    }
  };

  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  return (
    <div 
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/tool/${tool.id}`);
        }
      }}
      className="glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1.5 relative border border-white/10 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-950/30 cursor-pointer select-none"
    >
      
      {/* Top Header Row */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ToolIcon name={tool.name} category={tool.category} url={tool.url} icon={tool.icon} size="md" />
              {tool.rank && (
                <span className="absolute -top-2 -left-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md shadow border border-white/20 z-20">
                  #{tool.rank}
                </span>
              )}
            </div>
            <div>
              <Link 
                to={`/tool/${tool.id}`} 
                onClick={(e) => e.stopPropagation()}
                className="font-bold text-slate-100 group-hover:text-violet-300 transition-colors flex items-center gap-1.5 text-base"
              >
                {tool.name}
                {tool.featured === 1 && (
                  <span className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" /> Top
                  </span>
                )}
              </Link>
              <p className="text-xs text-slate-400 font-medium">
                {tool.category} {tool.sub_category ? `· ${tool.sub_category}` : ''}
              </p>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleToggleBookmark}
            className={`p-2 rounded-xl border transition-all z-10 ${
              favorited
                ? 'bg-violet-600/30 border-violet-500 text-violet-300 fill-violet-400'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Bookmark className={`w-4 h-4 ${favorited ? 'fill-violet-400' : ''}`} />
          </button>
        </div>

        {/* Tagline / Description */}
        <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-3 font-normal">
          {tool.description || tool.tagline}
        </p>

        {/* Feature Pill Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {tool.agentic_score && (
            <span className="bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
              <Zap className="w-2.5 h-2.5 text-indigo-400" /> Score {tool.agentic_score}/10
            </span>
          )}
          {tool.monthly_traffic ? (
            <span className="bg-white/5 border border-white/10 text-slate-400 text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1">
              <Users className="w-2.5 h-2.5" /> {formatNumber(tool.monthly_traffic)} visits
            </span>
          ) : null}
        </div>
      </div>

      {/* Badges & Stats */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        <div className="flex items-center justify-between text-xs">
          
          {/* Rating */}
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{tool.rating || 4.8}</span>
            <span className="text-slate-500 font-normal text-[11px]">({tool.reviews_count || 0})</span>
          </div>

          {/* Pricing Badge */}
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getPricingBadgeColor(tool.pricing)}`}>
            {tool.pricing} {tool.starting_price > 0 ? `($${tool.starting_price})` : ''}
          </span>
        </div>

        {/* Action Controls Footer */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={handleUpvote}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all z-10 ${
              hasUpvoted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            <ThumbsUp className="w-3 h-3" />
            <span>{upvotes}</span>
          </button>

          {/* Details & Analysis Action Button */}
          <Link
            to={`/tool/${tool.id}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600/20 hover:bg-violet-600 border border-violet-500/30 text-violet-300 hover:text-white text-xs font-semibold group-hover:border-violet-500/60 transition-all z-10"
          >
            <span>Details & Analysis</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
