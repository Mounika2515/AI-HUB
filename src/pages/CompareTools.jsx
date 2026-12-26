import React, { useState, useEffect } from 'react';
import { GitCompare, Star, ExternalLink, Check, Plus, Trash2, ArrowUpRight, Zap, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToolIcon from '../components/ToolIcon';
import staticToolsFallback from '../data/top_100_ai_tools_2026.json';

export default function CompareTools() {
  const [allTools, setAllTools] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tools')
      .then(res => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setAllTools(data);
          setSelectedIds([data[0]?.id, data[1]?.id].filter(Boolean));
        } else {
          loadFallback();
        }
        setLoading(false);
      })
      .catch(() => {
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
        rating: Number(t.User_Rating) || 4.7,
        api_available: t.API_Available || 'Yes',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
        url: `https://www.google.com/search?q=${encodeURIComponent(name + ' AI')}`
      };
    });
    setAllTools(list);
    setSelectedIds([list[0]?.id, list[1]?.id].filter(Boolean));
  };

  const handleSelectTool = (index, newId) => {
    const copy = [...selectedIds];
    copy[index] = newId;
    setSelectedIds(copy);
  };

  const handleRemoveSlot = (index) => {
    if (selectedIds.length > 2) {
      setSelectedIds(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleAddSlot = () => {
    if (selectedIds.length < 4) {
      const remaining = allTools.find(t => !selectedIds.includes(t.id));
      if (remaining) {
        setSelectedIds(prev => [...prev, remaining.id]);
      }
    }
  };

  const compareToolsList = selectedIds.map(id => allTools.find(t => t.id === id)).filter(Boolean);

  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toLocaleString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3">
            <GitCompare className="w-8 h-8 text-violet-400" />
            AI Tools Comparison Matrix
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Compare capabilities, pricing models, agentic intelligence scores, and monthly traffic side by side across 500 AI tools.
          </p>
        </div>

        {selectedIds.length < 4 && (
          <button
            onClick={handleAddSlot}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 border border-violet-500/40 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" /> Add Tool ({selectedIds.length}/4)
          </button>
        )}
      </div>

      {/* Comparison Grid Matrix Table */}
      {loading ? (
        <div className="glass-card rounded-2xl p-12 text-center text-slate-400 text-xs">
          <div className="w-8 h-8 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin mx-auto mb-3" />
          Loading comparison matrix data...
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-6 overflow-x-auto border border-white/10">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-1/4">Metric / Dimension</th>
                {selectedIds.map((selectedId, idx) => {
                  const currentTool = allTools.find(t => t.id === selectedId);
                  return (
                    <th key={idx} className="p-4 w-1/3 min-w-[200px] relative">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <select
                          value={selectedId}
                          onChange={(e) => handleSelectTool(idx, e.target.value)}
                          className="w-full bg-[#12121e] border border-white/15 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-violet-500"
                        >
                          {allTools.map(t => (
                            <option key={t.id} value={t.id}>
                              #{t.rank || 0} - {t.name} ({t.category})
                            </option>
                          ))}
                        </select>
                        {selectedIds.length > 2 && (
                          <button
                            onClick={() => handleRemoveSlot(idx)}
                            className="text-slate-500 hover:text-red-400 p-1"
                            title="Remove column"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {currentTool && (
                        <div className="flex items-center gap-3">
                          <ToolIcon name={currentTool.name} category={currentTool.category} url={currentTool.url} icon={currentTool.icon} size="md" />
                          <div>
                            <div className="text-sm font-bold text-white flex items-center gap-1.5">
                              {currentTool.name}
                              <span className="text-[10px] bg-violet-600/30 text-violet-300 px-1.5 py-0.5 rounded font-black">
                                #{currentTool.rank}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400">{currentTool.category}</div>
                          </div>
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {/* Category */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Category & Subdomain</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4 text-slate-200">
                    <span className="font-semibold text-white">{t.category}</span>
                    {t.sub_category ? <span className="text-slate-400"> · {t.sub_category}</span> : ''}
                  </td>
                ))}
              </tr>

              {/* Global Rank */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Global Rank (2026)</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4 font-black text-violet-300">
                    #{t.rank} in AI Dataset
                  </td>
                ))}
              </tr>

              {/* Rating */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">User Rating</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4">
                    <div className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span>{t.rating || 4.8} / 5.0</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Agentic Capability Score */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Agentic Capability Score</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30 flex items-center gap-1 w-fit">
                      <Zap className="w-3.5 h-3.5" /> {t.agentic_score || 5.0} / 10
                    </span>
                  </td>
                ))}
              </tr>

              {/* Monthly Traffic */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Monthly Traffic (Est.)</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4 text-slate-200 font-semibold">
                    {formatNumber(t.monthly_traffic)} visits/mo
                  </td>
                ))}
              </tr>

              {/* Active Users */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Active Users (Est.)</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4 text-slate-200">
                    {formatNumber(t.active_users)} active users
                  </td>
                ))}
              </tr>

              {/* Pricing Model */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Pricing Model</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4">
                    <span className="font-semibold text-white">{t.pricing}</span>
                    {t.starting_price > 0 && (
                      <span className="text-slate-400 block text-[11px]">Starts at ${t.starting_price}/mo</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* API Available */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">API Availability</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      t.api_available === 'Yes' 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                        : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {t.api_available === 'Yes' ? 'API Available' : 'No API'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Description */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Overview</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4 text-slate-300 leading-relaxed">
                    {t.description || t.tagline}
                  </td>
                ))}
              </tr>

              {/* Action Links */}
              <tr>
                <td className="p-4 font-semibold text-slate-400">Action</td>
                {compareToolsList.map(t => (
                  <td key={t.id} className="p-4">
                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/tool/${t.id}`}
                        className="py-1.5 px-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold text-center transition-all"
                      >
                        View Full Details
                      </Link>
                      {t.url && (
                        <a
                          href={t.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-1 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-center flex items-center justify-center gap-1"
                        >
                          Visit Website <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
