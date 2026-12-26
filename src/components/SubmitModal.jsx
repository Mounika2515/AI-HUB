import React, { useState } from 'react';
import { X, PlusCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SubmitModal({ isOpen, onClose, onSubmitted }) {
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    category: 'Code & Writing',
    pricing: 'Freemium',
    url: '',
    image: '',
    features: '',
    tags: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to submit AI tool');
      }

      const created = await res.json();
      setSuccess(true);
      if (onSubmitted) onSubmitted(created);
      
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#0f0f18] border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-xl bg-violet-600/20 text-violet-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">Submit your AI Tool</h3>
            <p className="text-xs text-slate-400">Feature your AI tool or product on AI-HUB.</p>
          </div>
        </div>

        {success ? (
          <div className="py-12 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h4 className="font-bold text-lg text-white">Tool Submitted Successfully!</h4>
            <p className="text-xs text-slate-400">Your tool is now live in the directory.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs text-slate-300">
            {error && (
              <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 font-medium">Tool Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CodeCraft AI"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Website URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">Tagline *</label>
              <input
                type="text"
                required
                placeholder="Short 1-sentence headline describing what your tool does"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 font-medium">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                >
                  <option value="Code & Writing">Code & Writing</option>
                  <option value="Image Generation">Image Generation</option>
                  <option value="Developer Tools">Developer Tools</option>
                  <option value="Research & Search">Research & Search</option>
                  <option value="Audio & Speech">Audio & Speech</option>
                  <option value="Video & Animation">Video & Animation</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 font-medium">Pricing Model</label>
                <select
                  value={formData.pricing}
                  onChange={(e) => setFormData({ ...formData, pricing: e.target.value })}
                  className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                >
                  <option value="Free">Free</option>
                  <option value="Freemium">Freemium</option>
                  <option value="Paid">Paid</option>
                  <option value="Open Source">Open Source</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">Description</label>
              <textarea
                rows="3"
                placeholder="Full description of capabilities, target audience, and key highlights..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Image / Logo URL (Optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-[#161624] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold flex items-center gap-1.5 shadow-lg shadow-violet-600/30"
              >
                {loading ? 'Submitting...' : 'Publish AI Tool'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
