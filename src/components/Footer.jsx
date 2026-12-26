import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07070c] pt-12 pb-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-violet-400" />
              <span className="font-bold text-lg text-white">AI-<span className="text-violet-400">HUB</span></span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Discover, evaluate, and compare top artificial intelligence tools shaping the future of engineering, design, writing, and research.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-3 uppercase tracking-wider text-[11px]">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/tools" className="hover:text-violet-400 transition-colors">AI Tools Directory</Link></li>
              <li><Link to="/categories" className="hover:text-violet-400 transition-colors">Browse 18+ Categories</Link></li>
              <li><Link to="/compare" className="hover:text-violet-400 transition-colors">Side-by-Side Comparison</Link></li>
              <li><Link to="/favorites" className="hover:text-violet-400 transition-colors">Saved Bookmarks</Link></li>
            </ul>
          </div>

          {/* Top Categories */}
          <div>
            <h4 className="font-semibold text-white mb-3 uppercase tracking-wider text-[11px]">Popular AI Domains</h4>
            <ul className="space-y-2">
              <li><Link to="/tools?category=Conversational%20AI" className="hover:text-violet-400 transition-colors">Conversational AI</Link></li>
              <li><Link to="/tools?category=Coding%20Assistant" className="hover:text-violet-400 transition-colors">Coding Assistants</Link></li>
              <li><Link to="/tools?category=Image%20Generation" className="hover:text-violet-400 transition-colors">Image Generation</Link></li>
              <li><Link to="/tools?category=Developer%20Tools" className="hover:text-violet-400 transition-colors">Developer Tools</Link></li>
            </ul>
          </div>

          {/* Newsletter / Info */}
          <div>
            <h4 className="font-semibold text-white mb-3 uppercase tracking-wider text-[11px]">Stay Updated</h4>
            <p className="mb-3">Get weekly updates on top ranking AI tools, benchmarks, and model releases.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email address..."
                className="w-full bg-[#12121c] border border-white/10 rounded-lg px-3 py-1.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
              <button className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} AI-HUB · Comprehensive 500+ AI Tools Directory.</p>
          <div className="flex items-center gap-1 text-slate-500">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for the Global AI Community</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
