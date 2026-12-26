import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, ExternalLink, Bookmark, ThumbsUp, Eye, Sparkles, CheckCircle2, MessageSquare, 
  ArrowLeft, Send, Zap, Users, Globe, Calendar, DollarSign, Cpu
} from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import ToolCard from '../components/ToolCard';
import ToolIcon from '../components/ToolIcon';
import staticToolsFallback from '../data/top_100_ai_tools_2026.json';

export default function ToolDetail() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [tool, setTool] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(true);

  // AI Summary state
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [aiSummary, setAiSummary] = useState('');

  // Post Review Form state
  const [reviewForm, setReviewForm] = useState({
    user_name: '',
    rating: 5,
    title: '',
    comment: ''
  });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Fetch tool details
    fetch(`/api/tools/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Tool not found on server');
        return res.json();
      })
      .then(data => {
        if (data && !data.error) {
          setTool(data);
          setAiSummary(data.ai_summary || '');
          
          // Fetch reviews
          fetch(`/api/tools/${id}/reviews`)
            .then(res => res.json())
            .then(revs => Array.isArray(revs) && setReviews(revs))
            .catch(() => {});

          // Fetch alternative tools
          fetch('/api/tools')
            .then(res => res.json())
            .then(allTools => {
              if (Array.isArray(allTools)) {
                const alts = allTools.filter(t => t.id !== id && t.category === data.category).slice(0, 3);
                setAlternatives(alts);
              }
            }).catch(() => {});
        } else {
          loadFallbackTool(id);
        }
        setLoading(false);
      })
      .catch(err => {
        console.warn('API error, falling back to static dataset:', err);
        loadFallbackTool(id);
        setLoading(false);
      });
  }, [id]);

  const loadFallbackTool = (targetId) => {
    const found = staticToolsFallback.find((t, idx) => {
      const name = t.Tool_Name || t.name || '';
      const cleanSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      const slugId = cleanSlug ? `${cleanSlug}-${t.Rank || idx + 1}` : `tool-${idx + 1}`;
      return slugId === targetId || cleanSlug === targetId;
    }) || staticToolsFallback[0];

    if (found) {
      const name = found.Tool_Name || 'AI Tool';
      const rank = Number(found.Rank) || 1;
      const formatted = {
        id: targetId,
        rank,
        name,
        tagline: found.Sub_Category || found.Description || '',
        description: found.Description || '',
        category: found.Primary_Category || 'Productivity',
        sub_category: found.Sub_Category || '',
        pricing: found.Pricing_Model || 'Freemium',
        starting_price: Number(found.Starting_Price_USD) || 0,
        monthly_traffic: Number(found.Monthly_Traffic_Est) || 0,
        active_users: Number(found.Active_Users_Est) || 0,
        agentic_score: Number(found.Agentic_Capability_Score) || 5.0,
        release_year: found.Release_Year || 2023,
        api_available: found.API_Available || 'Yes',
        url: `https://www.google.com/search?q=${encodeURIComponent(name + ' AI')}`,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
        rating: Number(found.User_Rating) || 4.8,
        reviews_count: 85,
        views: 3400,
        upvotes: 1250,
        featured: rank <= 12 ? 1 : 0,
        ai_summary: `${name} is ranked #${rank} globally with an agentic score of ${found.Agentic_Capability_Score || 5.0}/10.`,
        features: [
          `${found.Primary_Category} Core Capability`,
          found.Sub_Category ? `Specialized for ${found.Sub_Category}` : 'Intelligent Workflows',
          `API Integration: ${found.API_Available || 'Yes'}`,
          `Agentic rating: ${found.Agentic_Capability_Score || 5.0}/10`
        ],
        tags: [found.Primary_Category, found.Sub_Category, found.Pricing_Model].filter(Boolean)
      };
      setTool(formatted);
      setAiSummary(formatted.ai_summary);

      // Alternatives from fallback
      const alts = staticToolsFallback
        .filter(t => t.Primary_Category === found.Primary_Category && t.Tool_Name !== found.Tool_Name)
        .slice(0, 3)
        .map((t, idx) => {
          const tName = t.Tool_Name || '';
          const clean = tName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return {
            id: `${clean}-${t.Rank || idx + 1}`,
            rank: t.Rank,
            name: tName,
            tagline: t.Sub_Category || t.Description || '',
            description: t.Description || '',
            category: t.Primary_Category,
            pricing: t.Pricing_Model,
            rating: t.User_Rating || 4.7,
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
            upvotes: 100,
            views: 500
          };
        });
      setAlternatives(alts);
    }
  };

  const handleGenerateAiSummary = async () => {
    setGeneratingSummary(true);
    try {
      const res = await fetch(`/api/tools/${id}/ai-summary`, { method: 'POST' });
      const data = await res.json();
      if (data.ai_summary) {
        setAiSummary(data.ai_summary);
      }
    } catch (err) {
      console.error('Failed AI summary:', err);
    } finally {
      setGeneratingSummary(false);
    }
  };

  const handlePostReview = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/tools/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewForm)
      });
      if (res.ok) {
        const newRev = await res.json();
        setReviews(prev => [newRev, ...prev]);
        setReviewSuccess(true);
        setReviewForm({ user_name: '', rating: 5, title: '', comment: '' });
        setTimeout(() => setReviewSuccess(false), 2000);
      }
    } catch (err) {
      console.error('Review submit failed:', err);
    } finally {
      setSubmittingReview(false);
    }
  };

  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs text-slate-400">Loading AI Tool details...</p>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Tool Not Found</h2>
        <p className="text-xs text-slate-400">The requested AI tool could not be located in our directory.</p>
        <Link to="/tools" className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-xs font-semibold rounded-xl">
          <ArrowLeft className="w-4 h-4" /> Return to Directory
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(tool.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Back Link */}
      <Link to="/tools" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to AI Tools Directory
      </Link>

      {/* Main Tool Header Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          
          <div className="flex items-start gap-4">
            <div className="relative">
              <ToolIcon name={tool.name} category={tool.category} url={tool.url} icon={tool.icon} size="xl" />
              {tool.rank && (
                <span className="absolute -top-2 -left-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-black px-2 py-0.5 rounded-lg shadow border border-white/20 z-20">
                  #{tool.rank}
                </span>
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{tool.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {tool.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  {tool.pricing} {tool.starting_price > 0 ? `($${tool.starting_price}/mo)` : ''}
                </span>
              </div>

              <p className="text-sm text-slate-300 font-medium leading-relaxed max-w-2xl">
                {tool.tagline || tool.description}
              </p>

              {/* Stats Bar */}
              <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 flex-wrap">
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{tool.rating || 4.8}</span>
                  <span className="text-slate-400 font-normal">({reviews.length || tool.reviews_count || 0} reviews)</span>
                </div>
                {tool.agentic_score && (
                  <div className="flex items-center gap-1 text-indigo-300 font-semibold bg-indigo-500/15 px-2 py-0.5 rounded-md border border-indigo-500/30">
                    <Zap className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Agentic Score: {tool.agentic_score}/10</span>
                  </div>
                )}
                {tool.monthly_traffic ? (
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>{formatNumber(tool.monthly_traffic)} visits/mo</span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center sm:flex-col gap-3 w-full sm:w-auto">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-violet-600/30 transition-all"
            >
              Visit Official Website
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={() => toggleFavorite(tool.id)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                favorited
                  ? 'bg-violet-600/30 border-violet-500 text-violet-300'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${favorited ? 'fill-violet-400' : ''}`} />
              {favorited ? 'Bookmarked' : 'Add to Favorites'}
            </button>
          </div>
        </div>

        {/* AI Summary Generator Card */}
        <div className="rounded-2xl p-5 bg-gradient-to-r from-violet-950/40 via-indigo-950/30 to-[#0c0c16] border border-violet-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="font-extrabold text-sm text-white">AI Executive Summary</h3>
            </div>
            <button
              onClick={handleGenerateAiSummary}
              disabled={generatingSummary}
              className="px-3 py-1.5 rounded-lg bg-violet-600/40 hover:bg-violet-600 border border-violet-500/50 text-violet-200 text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {generatingSummary ? 'Synthesizing AI Summary...' : 'Regenerate Summary'}
            </button>
          </div>
          
          <p className="text-xs text-slate-300 leading-relaxed italic bg-black/30 p-3.5 rounded-xl border border-white/5">
            "{aiSummary || `${tool.name} is ranked #${tool.rank || 1} in artificial intelligence software. It specializes in ${tool.category} and offers high-level automation, an agentic score of ${tool.agentic_score || 5}/10, and flexible ${tool.pricing} licensing.`}"
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[11px] text-slate-400 block font-medium">Global Dataset Rank</span>
            <span className="text-lg font-black text-violet-300">#{tool.rank || 1}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[11px] text-slate-400 block font-medium">Agentic Score</span>
            <span className="text-lg font-black text-indigo-300">{tool.agentic_score || 5.0} / 10</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[11px] text-slate-400 block font-medium">Estimated Traffic</span>
            <span className="text-lg font-black text-emerald-300">{formatNumber(tool.monthly_traffic)} visits</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[11px] text-slate-400 block font-medium">API Integration</span>
            <span className="text-lg font-black text-amber-300">{tool.api_available || 'Yes'}</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Description & Features vs Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Details, Features, Alternatives */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Detailed Description */}
          <div className="glass-card rounded-2xl p-6 space-y-3 border border-white/10">
            <h3 className="font-bold text-base text-white">About {tool.name}</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-normal whitespace-pre-line">
              {tool.description || tool.tagline}
            </p>

            {/* Tags */}
            {tool.tags && tool.tags.length > 0 && (
              <div className="pt-3 border-t border-white/5 flex flex-wrap gap-2">
                <span className="text-xs font-semibold text-slate-500">Tags:</span>
                {tool.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 rounded-md bg-white/5 text-slate-300 text-[11px] border border-white/10">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Key Features */}
          {tool.features && tool.features.length > 0 && (
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-white/10">
              <h3 className="font-bold text-base text-white">Key Capabilities & Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tool.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
                    <span className="text-xs text-slate-200">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related / Alternative Tools */}
          {alternatives.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-white">Similar & Alternative Tools in {tool.category}</h3>
                <Link to={`/tools?category=${encodeURIComponent(tool.category)}`} className="text-xs font-semibold text-violet-400 hover:text-violet-300">
                  View All &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {alternatives.map(alt => (
                  <ToolCard key={alt.id} tool={alt} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (1 Col): Community Reviews & Feedback */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-6 border border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-violet-400" />
                Community Reviews
              </h3>
              <span className="text-xs bg-white/5 px-2 py-0.5 rounded-full border border-white/10 text-slate-400">
                {reviews.length} reviews
              </span>
            </div>

            {/* Submit Review Form */}
            <form onSubmit={handlePostReview} className="space-y-3 pt-3 border-t border-white/10">
              <h4 className="text-xs font-bold text-slate-300">Leave an Evaluation</h4>
              
              <input
                type="text"
                placeholder="Your Name"
                value={reviewForm.user_name}
                onChange={e => setReviewForm({ ...reviewForm, user_name: e.target.value })}
                required
                className="w-full bg-[#12121e] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Rating:</span>
                <select
                  value={reviewForm.rating}
                  onChange={e => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                  className="bg-[#12121e] border border-white/10 rounded-xl px-2 py-1 text-xs text-amber-400 focus:outline-none focus:border-violet-500"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5/5 - Outstanding)</option>
                  <option value={4}>⭐⭐⭐⭐ (4/5 - Very Good)</option>
                  <option value={3}>⭐⭐⭐ (3/5 - Average)</option>
                  <option value={2}>⭐⭐ (2/5 - Poor)</option>
                  <option value={1}>⭐ (1/5 - Avoid)</option>
                </select>
              </div>

              <input
                type="text"
                placeholder="Headline (e.g., 'Unmatched speed for daily tasks')"
                value={reviewForm.title}
                onChange={e => setReviewForm({ ...reviewForm, title: e.target.value })}
                required
                className="w-full bg-[#12121e] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />

              <textarea
                rows={3}
                placeholder="Write your honest review and hands-on experience with this tool..."
                value={reviewForm.comment}
                onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
                required
                className="w-full bg-[#12121e] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-violet-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                {submittingReview ? 'Submitting...' : 'Post Review'}
              </button>

              {reviewSuccess && (
                <p className="text-[11px] text-emerald-400 text-center font-medium">
                  Review submitted successfully!
                </p>
              )}
            </form>

            {/* Review List */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">
                  No user reviews yet. Be the first to evaluate {tool.name}!
                </p>
              ) : (
                reviews.map(rev => (
                  <div key={rev.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200">{rev.user_name}</span>
                      <div className="flex items-center text-amber-400 text-[11px]">
                        {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    {rev.title && <div className="text-xs font-semibold text-white">{rev.title}</div>}
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
