import React from 'react';
import { 
  Bot, Code, Cpu, Sparkles, Brain, Mic, Video, Zap, ShieldCheck, DollarSign, 
  Briefcase, HeartPulse, ShoppingCart, MessageSquare, GraduationCap, Globe, Scale, 
  PenTool, Music, Terminal, Workflow, Flame, Layers, Search, Eye, Share2, Compass,
  CheckCircle, Play, AtSign, Command, HelpCircle
} from 'lucide-react';

// Dedicated Authentic Brand Icons & SVGs for AI Tools
export const BRAND_SVGS = {
  // 1. OpenAI / ChatGPT / DALL-E / Sora
  'chatgpt': (
    <div className="w-full h-full bg-[#10a37f] rounded-xl flex items-center justify-center p-2 text-white shadow-inner">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M22.28 10.37a5.55 5.55 0 0 0-.47-4.48 5.68 5.68 0 0 0-5.18-2.82 5.56 5.56 0 0 0-3.6 1.34A5.55 5.55 0 0 0 4.3 5.76a5.68 5.68 0 0 0-.96 5.8 5.56 5.56 0 0 0 .94 4.48 5.68 5.68 0 0 0 5.18 2.82 5.56 5.56 0 0 0 3.6-1.34 5.55 5.55 0 0 0 8.73-1.35 5.68 5.68 0 0 0 .96-5.8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    </div>
  ),
  'dall-e 3': (
    <div className="w-full h-full bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-500 rounded-xl flex items-center justify-center p-2 text-white">
      <Sparkles className="w-full h-full" />
    </div>
  ),
  'sora': (
    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center p-2 text-white">
      <Video className="w-full h-full" />
    </div>
  ),

  // 2. Google Gemini / Google Workspace AI / Vertex AI
  'gemini': (
    <div className="w-full h-full bg-[#1e1f2b] rounded-xl flex items-center justify-center p-2 shadow-inner border border-blue-500/30">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M12 2C12 7.523 7.523 12 2 12c5.523 0 10 4.477 10 10 0-5.523 4.477-10 10-10-5.523 0-10-4.477-10-10z" fill="url(#gemini-gradient)" />
        <defs>
          <linearGradient id="gemini-gradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="0.5" stopColor="#818cf8" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  ),
  'google workspace ai': (
    <div className="w-full h-full bg-slate-900 border border-sky-500/40 rounded-xl flex items-center justify-center p-2 text-sky-400">
      <Sparkles className="w-full h-full" />
    </div>
  ),
  'vertex ai': (
    <div className="w-full h-full bg-[#1a73e8] rounded-xl flex items-center justify-center p-2 text-white font-black text-xs">
      V-AI
    </div>
  ),

  // 3. Canva AI
  'canva ai': (
    <div className="w-full h-full bg-gradient-to-tr from-[#00c4cc] to-[#7d2ae8] rounded-xl flex items-center justify-center text-white font-black text-xl italic font-serif shadow-lg">
      C
    </div>
  ),

  // 4. Character.AI
  'character.ai': (
    <div className="w-full h-full bg-[#24252e] border border-violet-500/40 rounded-xl flex items-center justify-center p-2 text-violet-400 shadow-md">
      <Bot className="w-full h-full" />
    </div>
  ),

  // 5. Claude / Anthropic
  'claude': (
    <div className="w-full h-full bg-[#d97706] rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3.5" fill="#fef3c7" />
      </svg>
    </div>
  ),

  // 6. Perplexity AI
  'perplexity ai': (
    <div className="w-full h-full bg-[#192428] border border-cyan-400/40 rounded-xl flex items-center justify-center p-2 text-cyan-400 shadow-md">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 3v18M3 12h18M6.5 6.5l11 11M6.5 17.5l11-11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </div>
  ),

  // 7. Grammarly
  'grammarly': (
    <div className="w-full h-full bg-[#15c39a] rounded-xl flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
      G
    </div>
  ),

  // 8. Microsoft 365 Copilot & Teams Copilot
  'microsoft 365 copilot': (
    <div className="w-full h-full bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-500 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Workflow className="w-full h-full" />
    </div>
  ),
  'teams copilot': (
    <div className="w-full h-full bg-[#464eb8] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      T
    </div>
  ),

  // 9. GitHub Copilot
  'github copilot': (
    <div className="w-full h-full bg-[#24292e] border border-purple-500/40 rounded-xl flex items-center justify-center p-2 text-purple-400 shadow-md">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="currentColor"/>
      </svg>
    </div>
  ),

  // 10. HubSpot AI
  'hubspot ai': (
    <div className="w-full h-full bg-[#ff7a59] rounded-xl flex items-center justify-center p-2 text-white font-black text-xl shadow-md">
      H
    </div>
  ),

  // 11. Midjourney
  'midjourney': (
    <div className="w-full h-full bg-[#0a0d18] border border-white/20 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M4 18l8-14 8 14H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M12 4v14" stroke="#a855f7" strokeWidth="2"/>
        <circle cx="12" cy="13" r="2.5" fill="#38bdf8"/>
      </svg>
    </div>
  ),

  // 12. DeepL
  'deepl': (
    <div className="w-full h-full bg-[#0f2b46] border border-cyan-500/40 rounded-xl flex items-center justify-center p-2 text-cyan-300 font-black text-lg">
      ⇄
    </div>
  ),

  // 13. Adobe Firefly
  'adobe firefly': (
    <div className="w-full h-full bg-gradient-to-tr from-[#fa0f00] via-[#ff6a00] to-[#ff0080] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      A
    </div>
  ),

  // 14. Duolingo Max
  'duolingo max': (
    <div className="w-full h-full bg-[#58cc02] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      🦉
    </div>
  ),

  // 15. Wix ADI
  'wix adi': (
    <div className="w-full h-full bg-black border border-white/20 rounded-xl flex items-center justify-center text-white font-black text-lg">
      WIX
    </div>
  ),

  // 16. Zoom AI Companion
  'zoom ai companion': (
    <div className="w-full h-full bg-[#2d8cff] rounded-xl flex items-center justify-center p-2 text-white">
      <Video className="w-full h-full" />
    </div>
  ),

  // 17. Stable Diffusion
  'stable diffusion': (
    <div className="w-full h-full bg-gradient-to-tr from-rose-500 via-purple-600 to-cyan-400 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Sparkles className="w-full h-full" />
    </div>
  ),

  // 18. Notion AI
  'notion ai': (
    <div className="w-full h-full bg-[#191919] border border-white/20 rounded-xl flex items-center justify-center text-white font-serif font-black text-2xl">
      N
    </div>
  ),

  // 19. Salesforce Einstein
  'salesforce einstein': (
    <div className="w-full h-full bg-[#00a1e0] rounded-xl flex items-center justify-center text-white font-black text-lg">
      SF
    </div>
  ),

  // 20. Replit AI
  'replit ai': (
    <div className="w-full h-full bg-[#f26207] rounded-xl flex items-center justify-center p-2 text-white font-mono font-bold text-lg">
      &lt;&gt;
    </div>
  ),

  // 21. ElevenLabs
  'elevenlabs': (
    <div className="w-full h-full bg-black border border-white/20 rounded-xl flex items-center justify-center gap-1.5 shadow-md">
      <div className="w-1.5 h-6 bg-white rounded-full"></div>
      <div className="w-1.5 h-6 bg-white rounded-full"></div>
    </div>
  ),

  // 22. Zapier AI
  'zapier ai': (
    <div className="w-full h-full bg-[#ff4a00] rounded-xl flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
      *
    </div>
  ),

  // 23. Hugging Face
  'hugging face': (
    <div className="w-full h-full bg-[#ffd21e] rounded-xl flex items-center justify-center text-2xl shadow-md">
      🤗
    </div>
  ),

  // 24. Remove.bg
  'remove.bg': (
    <div className="w-full h-full bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xs">
      CUT
    </div>
  ),

  // 25. Wolfram Alpha
  'wolfram alpha': (
    <div className="w-full h-full bg-[#dd1100] rounded-xl flex items-center justify-center text-white font-black text-lg">
      W
    </div>
  ),

  // 26. Cursor
  'cursor': (
    <div className="w-full h-full bg-[#0c0d14] border border-violet-500/50 rounded-xl flex items-center justify-center text-violet-400 font-mono font-black text-base shadow-lg">
      &gt;_
    </div>
  ),

  // 27. Runway / RunwayML
  'runway': (
    <div className="w-full h-full bg-gradient-to-tr from-violet-600 via-pink-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      R
    </div>
  ),
  'runwayml': (
    <div className="w-full h-full bg-gradient-to-tr from-violet-600 via-pink-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      R
    </div>
  ),

  // 28. Suno / Suno AI
  'suno': (
    <div className="w-full h-full bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Music className="w-full h-full" />
    </div>
  ),
  'suno ai': (
    <div className="w-full h-full bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Music className="w-full h-full" />
    </div>
  ),

  // 29. Jasper
  'jasper': (
    <div className="w-full h-full bg-[#191924] border border-fuchsia-500/40 rounded-xl flex items-center justify-center p-2 text-fuchsia-400 shadow-md">
      <Flame className="w-full h-full" />
    </div>
  ),

  // 30. Copy.ai
  'copy.ai': (
    <div className="w-full h-full bg-[#1b2b34] border border-emerald-400/40 rounded-xl flex items-center justify-center p-2 text-emerald-400">
      <PenTool className="w-full h-full" />
    </div>
  ),

  // 31. Leonardo.Ai
  'leonardo.ai': (
    <div className="w-full h-full bg-gradient-to-tr from-purple-800 to-fuchsia-600 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Sparkles className="w-full h-full" />
    </div>
  ),
  'leonardo ai': (
    <div className="w-full h-full bg-gradient-to-tr from-purple-800 to-fuchsia-600 rounded-xl flex items-center justify-center p-2 text-white shadow-md">
      <Sparkles className="w-full h-full" />
    </div>
  ),

  // 32. v0.dev
  'v0.dev': (
    <div className="w-full h-full bg-black border border-white/30 rounded-xl flex items-center justify-center text-white font-mono font-black text-sm shadow-md">
      v0
    </div>
  ),

  // 33. Bolt.new
  'bolt.new': (
    <div className="w-full h-full bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-xl flex items-center justify-center p-2 text-slate-950 font-black shadow-md">
      <Zap className="w-full h-full fill-slate-950" />
    </div>
  ),

  // 34. Mistral AI
  'mistral ai': (
    <div className="w-full h-full bg-[#ff5200] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      M
    </div>
  ),

  // 35. Grok
  'grok': (
    <div className="w-full h-full bg-black border border-white/20 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      𝕏
    </div>
  ),

  // 36. HeyGen
  'heygen': (
    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      H
    </div>
  ),

  // 37. Synthesia
  'synthesia': (
    <div className="w-full h-full bg-[#0d0f1a] border border-cyan-500/40 rounded-xl flex items-center justify-center p-2 text-cyan-400">
      <Video className="w-full h-full" />
    </div>
  ),

  // 38. Otter.ai
  'otter.ai': (
    <div className="w-full h-full bg-[#0066f5] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      🦦
    </div>
  ),

  // 39. Fireflies.ai
  'fireflies.ai': (
    <div className="w-full h-full bg-gradient-to-tr from-amber-400 to-yellow-600 rounded-xl flex items-center justify-center p-2 text-slate-950 font-black">
      <Sparkles className="w-full h-full" />
    </div>
  ),

  // 40. Slack AI
  'slack ai': (
    <div className="w-full h-full bg-[#4a154b] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      #
    </div>
  ),

  // 41. Descript
  'descript': (
    <div className="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-800 rounded-xl flex items-center justify-center text-white font-black text-lg">
      D
    </div>
  ),

  // 42. Tabnine
  'tabnine': (
    <div className="w-full h-full bg-[#1b2b3a] border border-blue-400/40 rounded-xl flex items-center justify-center text-blue-400 font-black text-lg">
      T9
    </div>
  ),

  // 43. Codeium / Windsurf
  'codeium': (
    <div className="w-full h-full bg-[#091e20] border border-emerald-400/40 rounded-xl flex items-center justify-center text-emerald-400 font-black text-lg">
      C
    </div>
  ),
  'windsurf': (
    <div className="w-full h-full bg-gradient-to-tr from-cyan-600 to-teal-500 rounded-xl flex items-center justify-center p-2 text-white font-black">
      🏄
    </div>
  ),

  // 44. Make (Integromat)
  'make (integromat)': (
    <div className="w-full h-full bg-[#6a1b9a] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      M
    </div>
  ),
  'make': (
    <div className="w-full h-full bg-[#6a1b9a] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      M
    </div>
  ),

  // 45. Devin
  'devin': (
    <div className="w-full h-full bg-[#051c24] border border-cyan-400/50 rounded-xl flex items-center justify-center text-cyan-300 font-mono font-black text-sm">
      &gt;_D
    </div>
  ),

  // 46. Glean
  'glean': (
    <div className="w-full h-full bg-[#ff5e00] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      G
    </div>
  ),

  // 47. Gamma / Gamma App
  'gamma': (
    <div className="w-full h-full bg-gradient-to-tr from-violet-700 to-fuchsia-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      γ
    </div>
  ),
  'gamma app': (
    <div className="w-full h-full bg-gradient-to-tr from-violet-700 to-fuchsia-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
      γ
    </div>
  ),

  // 48. Llama 3 / Meta AI
  'llama 3': (
    <div className="w-full h-full bg-[#0064e0] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      🦙
    </div>
  ),
  'meta ai': (
    <div className="w-full h-full bg-[#0064e0] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
      ∞
    </div>
  ),

  // 49. LangChain & LlamaIndex
  'langchain': (
    <div className="w-full h-full bg-[#112a20] border border-emerald-500/40 rounded-xl flex items-center justify-center text-xl shadow-md">
      🦜
    </div>
  ),
  'llamaindex': (
    <div className="w-full h-full bg-[#20112a] border border-purple-500/40 rounded-xl flex items-center justify-center text-xl shadow-md">
      🦙
    </div>
  ),

  // 50. Phind
  'phind': (
    <div className="w-full h-full bg-[#0e1726] border border-indigo-500/40 rounded-xl flex items-center justify-center text-indigo-400 font-black text-base">
      &lt;P/&gt;
    </div>
  )
};

// Generates an attractive, consistent color gradient based on any AI tool name
export function getToolColorTheme(name = '', category = 'Productivity') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hues = [
    'from-violet-600 to-indigo-700 text-violet-200 border-violet-500/40',
    'from-cyan-600 to-blue-700 text-cyan-200 border-cyan-500/40',
    'from-emerald-600 to-teal-700 text-emerald-200 border-emerald-500/40',
    'from-fuchsia-600 to-purple-700 text-fuchsia-200 border-fuchsia-500/40',
    'from-amber-600 to-orange-700 text-amber-200 border-amber-500/40',
    'from-rose-600 to-pink-700 text-rose-200 border-rose-500/40',
    'from-sky-600 to-indigo-700 text-sky-200 border-sky-500/40',
    'from-lime-600 to-emerald-700 text-lime-200 border-lime-500/40',
    'from-indigo-600 to-purple-800 text-indigo-200 border-indigo-500/40'
  ];
  const idx = Math.abs(hash) % hues.length;
  return hues[idx];
}
