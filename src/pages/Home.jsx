import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, Search, ArrowRight, Code, Image as ImageIcon, Cpu, Mic, Video, 
  Brain, Layers, MessageSquareCode, TrendingUp, ShieldCheck, Zap, Bot 
} from 'lucide-react';
import ToolCard from '../components/ToolCard';
import staticToolsFallback from '../data/top_100_ai_tools_2026.json';

export default function Home({ onOpenSubmit }) {
  const navigate = useNavigate();
  const [featuredTools, setFeaturedTools] = useState([]);
  const [trendingTools, setTrendingTools] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tools')
      .then(res => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setFeaturedTools(data.filter(t => t.rank <= 6 || t.featured === 1).slice(0, 6));
          setTrendingTools(data.slice(6, 12));
        } else {
          loadFallback();
        }
        setLoading(false);
      })
      .catch(err => {
        console.warn('API error, falling back to static dataset:', err);
        loadFallback();
        setLoading(false);
      });
  }, []);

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
        sub_category: t.Sub_Category || '',
        pricing: t.Pricing_Model || 'Freemium',
        starting_price: Number(t.Starting_Price_USD) || 0,
        monthly_traffic: Number(t.Monthly_Traffic_Est) || 0,
        active_users: Number(t.Active_Users_Est) || 0,
        agentic_score: Number(t.Agentic_Capability_Score) || 5.0,
        rating: Number(t.User_Rating) || 4.8,
        reviews_count: 120,
        views: 4500,
        upvotes: 890,
        featured: (t.Rank <= 12) ? 1 : 0,
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
        url: `https://www.google.com/search?q=${encodeURIComponent(name + ' AI')}`
      };
    });
    setFeaturedTools(list.slice(0, 6));
    setTrendingTools(list.slice(6, 12));
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    { name: 'Conversational AI', icon: Bot, count: '5 Tools', color: 'from-blue-500/20 to-indigo-500/20 text-blue-400' },
    { name: 'Developer Tools', icon: Cpu, count: '58 Tools', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400' },
    { name: 'Image Generation', icon: ImageIcon, count: '33 Tools', color: 'from-sky-500/20 to-blue-500/20 text-sky-400' },
    { name: 'Coding Assistant', icon: Code, count: '27 Tools', color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400' },
    { name: 'Research & Search', icon: Brain, count: '29 Tools', color: 'from-amber-500/20 to-orange-500/20 text-amber-400' },
    { name: 'Video Generation', icon: Video, count: '27 Tools', color: 'from-indigo-500/20 to-cyan-500/20 text-indigo-400' },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 text-center overflow-hidden">
        {/* Glow backdrop shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-4 space-y-6">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Discover & Compare 500+ AI Tools in 2026</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            The Ultimate Hub for <span className="text-gradient">AI Tools & Prompts</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Discover, evaluate, and compare top artificial intelligence technologies shaping engineering, design, agentic automation, and workflows.
          </p>

          {/* Search Box */}
          <form onSubmit={handleHeroSearch} className="max-w-xl mx-auto relative flex items-center pt-2">
            <div className="relative w-full">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search across 500 AI tools (e.g. 'ChatGPT', 'Cursor', 'Claude', 'FLUX')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-28 py-3.5 bg-[#12121e] border border-white/15 rounded-2xl text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 shadow-xl"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center gap-1"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Tag Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-400">
            <span className="font-semibold text-slate-500">Popular AI:</span>
            {['ChatGPT', 'Gemini', 'Claude', 'Canva AI', 'Perplexity', 'GitHub Copilot', 'Cursor'].map(tag => (
              <button
                key={tag}
                onClick={() => navigate(`/tools?search=${encodeURIComponent(tag)}`)}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-violet-400" />
              Explore by Domain & Category
            </h2>
            <p className="text-xs text-slate-400">Find specialized AI tools tailored to your exact industry workflow.</p>
          </div>
          <Link to="/categories" className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1">
            View All 18+ Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/tools?category=${encodeURIComponent(cat.name)}`}
                className="glass-card rounded-2xl p-4 flex flex-col items-center text-center gap-3 transition-all duration-200 hover:-translate-y-1 group border border-white/10 hover:border-violet-500/30"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-slate-200 group-hover:text-violet-300 transition-colors">{cat.name}</h3>
                  <span className="text-[10px] text-slate-400 font-medium">{cat.count}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Top Ranked AI Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Top Ranked AI Tools (2026 Global Dataset)
            </h2>
            <p className="text-xs text-slate-400">Highest evaluated artificial intelligence systems across reasoning, code, and design.</p>
          </div>
          <Link to="/tools" className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1">
            Browse All 500 Tools <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="glass-card rounded-2xl p-5 h-48 animate-pulse bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </section>

      {/* Trending Section */}
      {trendingTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                Trending High-Velocity AI Software
              </h2>
              <p className="text-xs text-slate-400">Rising AI software tools gaining significant user adoption.</p>
            </div>
            <Link to="/tools?sort=traffic" className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1">
              Sort by Traffic <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* AI Comparison Matrix Teaser Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 relative overflow-hidden bg-gradient-to-r from-violet-900/30 via-indigo-900/20 to-slate-900 border border-violet-500/30">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" /> AI Comparison Matrix
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Compare AI Capabilities, Scores & Pricing Side-by-Side
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Evaluate differences in agentic capability ratings, monthly web traffic, user sentiment, and API availability across 500 frontier AI systems.
            </p>
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-lg shadow-violet-600/30 transition-all"
            >
              Open Comparison Matrix <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Submit CTA Section */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Built an AI Tool or Product?</h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Reach thousands of AI enthusiasts, developers, and founders by listing your tool on AI-HUB.
        </p>
        <button
          onClick={onOpenSubmit}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-violet-600/30 transition-all"
        >
          Submit Your AI Product Now
        </button>
      </section>
    </div>
  );
}
