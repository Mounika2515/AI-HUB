import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Sparkles, X, RefreshCw, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import ToolCard from '../components/ToolCard';
import staticToolsFallback from '../data/top_100_ai_tools_2026.json';

const ALL_CATEGORIES = [
  'All',
  'Conversational AI',
  'Coding Assistant',
  'Developer Tools',
  'Image Generation',
  'Video Generation',
  'Audio & Voice',
  'Research & Search',
  'Productivity',
  'Marketing',
  'Agentic AI',
  'Finance AI',
  'Legal AI',
  'Healthcare AI',
  'Automation',
  'Customer Support',
  'Education',
  'E-commerce AI',
  'Cybersecurity AI',
  'HR & Recruiting',
  'Web Builder',
  'Writing & Content'
];

export default function ToolsDirectory() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 24;

  // Filter States
  const searchArg = searchParams.get('search') || '';
  const categoryArg = searchParams.get('category') || 'All';
  const pricingArg = searchParams.get('pricing') || 'All';
  const sortArg = searchParams.get('sort') || 'rank';

  const [search, setSearch] = useState(searchArg);
  const [category, setCategory] = useState(categoryArg);
  const [pricing, setPricing] = useState(pricingArg);
  const [sort, setSort] = useState(sortArg);

  // Sync state with URL params
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || 'All');
    setPricing(searchParams.get('pricing') || 'All');
    setSort(searchParams.get('sort') || 'rank');
    setPage(1);
  }, [searchParams]);

  // Fetch tools whenever filters change
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category && category !== 'All') params.set('category', category);
    if (pricing && pricing !== 'All') params.set('pricing', pricing);
    if (sort) params.set('sort', sort);

    fetch(`/api/tools?${params.toString()}`)
      .then(res => {
        if (!res.ok) throw new Error('Network response error');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setTools(data);
        } else {
          // Fallback to client-side formatted tools
          loadClientFallback(search, category, pricing, sort);
        }
        setLoading(false);
      })
      .catch(err => {
        console.warn('API unavailable, using bundled static dataset fallback:', err);
        loadClientFallback(search, category, pricing, sort);
        setLoading(false);
      });
  }, [search, category, pricing, sort]);

  const loadClientFallback = (s, cat, pr, st) => {
    let list = staticToolsFallback.map((t, idx) => {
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
        sub_category: t.Sub_Category || '',
        pricing: t.Pricing_Model || 'Freemium',
        starting_price: Number(t.Starting_Price_USD) || 0,
        monthly_traffic: Number(t.Monthly_Traffic_Est) || 0,
        active_users: Number(t.Active_Users_Est) || 0,
        agentic_score: Number(t.Agentic_Capability_Score) || 5.0,
        rating: Number(t.User_Rating) || 4.7,
        reviews_count: 50,
        views: 1200,
        upvotes: 300,
        featured: (t.Rank <= 12) ? 1 : 0,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
        url: `https://www.google.com/search?q=${encodeURIComponent(name + ' AI')}`
      };
    });

    if (s) {
      const q = s.toLowerCase();
      list = list.filter(t => 
        t.name.toLowerCase().includes(q) || 
        t.description.toLowerCase().includes(q) || 
        t.category.toLowerCase().includes(q) ||
        t.sub_category.toLowerCase().includes(q)
      );
    }
    if (cat && cat !== 'All') {
      list = list.filter(t => t.category.toLowerCase().includes(cat.toLowerCase()));
    }
    if (pr && pr !== 'All') {
      list = list.filter(t => t.pricing === pr);
    }

    if (st === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (st === 'agentic') list.sort((a, b) => (b.agentic_score || 0) - (a.agentic_score || 0));
    else if (st === 'traffic') list.sort((a, b) => (b.monthly_traffic || 0) - (a.monthly_traffic || 0));
    else if (st === 'upvotes') list.sort((a, b) => b.upvotes - a.upvotes);
    else list.sort((a, b) => (a.rank || 999) - (b.rank || 999));

    setTools(list);
  };

  const updateFilters = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val && val !== 'All') {
        updated.set(key, val);
      } else {
        updated.delete(key);
      }
    });
    setSearchParams(updated);
    setPage(1);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setPage(1);
  };

  const pricings = ['All', 'Free', 'Freemium', 'Paid'];

  // Pagination calculation
  const totalPages = Math.ceil(tools.length / itemsPerPage) || 1;
  const paginatedTools = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return tools.slice(start, start + itemsPerPage);
  }, [tools, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Directory Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3">
            AI Tools Directory
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
              {tools.length} Tools in Dataset
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Browse and filter through top-ranked artificial intelligence applications across 20+ disciplines.
          </p>
        </div>

        <button
          onClick={clearAllFilters}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors w-fit"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset All Filters
        </button>
      </div>

      {/* Filter & Control Toolbar */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
        
        {/* Search Bar & Primary Selects */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search across 500 AI tools, categories, models, features..."
              value={search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              className="w-full pl-10 pr-9 py-2.5 bg-[#141420] border border-white/10 rounded-xl text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />
            {search && (
              <button
                onClick={() => updateFilters({ search: '' })}
                className="absolute right-3 top-3 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Pricing Select */}
          <div>
            <select
              value={pricing}
              onChange={(e) => updateFilters({ pricing: e.target.value })}
              className="w-full bg-[#141420] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="All">All Pricing Models</option>
              {pricings.filter(p => p !== 'All').map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Sort By Select */}
          <div>
            <select
              value={sort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="w-full bg-[#141420] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            >
              <option value="rank">Sort by: Global Rank (#1 - #500)</option>
              <option value="agentic">Sort by: Agentic Capability Score</option>
              <option value="traffic">Sort by: Monthly Traffic / Popularity</option>
              <option value="rating">Sort by: Highest User Rating</option>
              <option value="upvotes">Sort by: Most Upvoted</option>
              <option value="featured">Sort by: Featured</option>
            </select>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Category:
          </span>
          {ALL_CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            return (
              <button
                key={cat}
                onClick={() => updateFilters({ category: cat })}
                className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20 font-semibold'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Active Filter Badges */}
        {(search || category !== 'All' || pricing !== 'All') && (
          <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-500">Active Filters:</span>
              {search && (
                <span className="bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                  Query: "{search}"
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilters({ search: '' })} />
                </span>
              )}
              {category !== 'All' && (
                <span className="bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                  Category: {category}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilters({ category: 'All' })} />
                </span>
              )}
              {pricing !== 'All' && (
                <span className="bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                  Pricing: {pricing}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilters({ pricing: 'All' })} />
                </span>
              )}
            </div>
            <button
              onClick={clearAllFilters}
              className="text-violet-400 hover:text-violet-300 font-medium underline text-xs"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Grid of Tools */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400 text-sm">Loading AI Tools directory...</p>
        </div>
      ) : tools.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No AI Tools Matched</h3>
          <p className="text-slate-400 text-xs max-w-sm mx-auto">
            We couldn't find any tools matching your criteria. Try adjusting your search query or removing filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-slate-400">
              <div>
                Showing {(page - 1) * itemsPerPage + 1} to {Math.min(page * itemsPerPage, tools.length)} of {tools.length} AI tools
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  disabled={page === 1}
                  className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 text-slate-200"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <span className="px-3 py-1 bg-violet-600/20 border border-violet-500/30 text-violet-300 rounded-lg font-semibold">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 text-slate-200"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
