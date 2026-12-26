import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Cpu, Search, Bookmark, PlusCircle, Sparkles, Menu, X, Layers, GitCompare } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar({ onOpenSubmit }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tools?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'AI Directory', path: '/tools' },
    { name: 'Categories', path: '/categories', icon: Layers },
    { name: 'Compare Tools', path: '/compare', icon: GitCompare },
    { name: 'Favorites', path: '/favorites', icon: Bookmark, badge: favorites.length },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#09090f]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-sky-400 p-0.5 shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-[#09090f] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-violet-400 group-hover:text-sky-400 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                AI-<span className="text-gradient">HUB</span>
                <Sparkles className="w-4 h-4 text-amber-400 inline" />
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider uppercase -mt-1 font-medium">500+ AI Tools</span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-xs w-full">
            <Search className="absolute left-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search 500+ AI tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-[#13131f] border border-white/10 rounded-full text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
            />
          </form>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-violet-500/15 text-violet-300 border border-violet-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                  {link.badge > 0 && (
                    <span className="bg-violet-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Submit CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSubmit}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-violet-600/20 hover:shadow-violet-600/40 transition-all duration-200"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Submit AI Tool
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#0f0f17] px-4 pt-2 pb-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search AI tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#181825] border border-white/10 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </form>

          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                {link.badge > 0 && (
                  <span className="bg-violet-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSubmit();
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white text-sm font-medium"
          >
            <PlusCircle className="w-4 h-4" />
            Submit AI Tool
          </button>
        </div>
      )}
    </header>
  );
}
