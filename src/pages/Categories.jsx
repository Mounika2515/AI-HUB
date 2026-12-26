import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, Image as ImageIcon, Cpu, Brain, Mic, Video, Layers, Sparkles, ArrowRight, 
  Zap, FolderSearch, ShieldCheck, DollarSign, Briefcase, HeartPulse, ShoppingCart, 
  Bot, MessageSquare, GraduationCap, Globe, SlidersHorizontal, Scale
} from 'lucide-react';

const CATEGORY_META = [
  {
    name: 'Developer Tools',
    icon: Cpu,
    count: '58 Tools',
    description: 'AI code generators, IDE extensions, continuous integration test agents, and terminal command intelligence.',
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
  },
  {
    name: 'Marketing',
    icon: Sparkles,
    count: '35 Tools',
    description: 'AI campaign automation, predictive analytics, ad copy generation, and multi-channel SEO optimization.',
    color: 'from-fuchsia-500/20 to-pink-500/20 text-fuchsia-400 border-fuchsia-500/30'
  },
  {
    name: 'Image Generation',
    icon: ImageIcon,
    count: '33 Tools',
    description: 'Text-to-image synthesis, photorealistic visual creation, AI graphic design, and artistic restoration.',
    color: 'from-sky-500/20 to-blue-500/20 text-sky-400 border-sky-500/30'
  },
  {
    name: 'Writing & Content',
    icon: Code,
    count: '32 Tools',
    description: 'Long-form editorial drafting, tone rephrasing, copywriting engines, and grammar proofreading.',
    color: 'from-violet-500/20 to-purple-500/20 text-violet-400 border-violet-500/30'
  },
  {
    name: 'Audio & Voice',
    icon: Mic,
    count: '32 Tools',
    description: 'Ultra-realistic voice cloning, text-to-speech narration, AI music composition, and audio mastering.',
    color: 'from-rose-500/20 to-pink-500/20 text-rose-400 border-rose-500/30'
  },
  {
    name: 'Education',
    icon: GraduationCap,
    count: '31 Tools',
    description: 'Personalized AI tutors, automated quiz generators, homework problem solvers, and curriculum planners.',
    color: 'from-lime-500/20 to-green-500/20 text-lime-400 border-lime-500/30'
  },
  {
    name: 'Research & Search',
    icon: Brain,
    count: '29 Tools',
    description: 'Conversational answer engines, real-time citation research, scientific literature indexing, and deep search.',
    color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30'
  },
  {
    name: 'Coding Assistant',
    icon: Code,
    count: '27 Tools',
    description: 'Intelligent pair programmers, real-time code completion, syntax debugging, and multi-file refactoring.',
    color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30'
  },
  {
    name: 'Video Generation',
    icon: Video,
    count: '27 Tools',
    description: 'Text-to-video generators, AI avatars, automated video editors, and cinematic scene synthesis.',
    color: 'from-indigo-500/20 to-cyan-500/20 text-indigo-400 border-indigo-500/30'
  },
  {
    name: 'Productivity',
    icon: Zap,
    count: '26 Tools',
    description: 'Office suite copilots, smart note taking, meeting summary transcribers, and project automation.',
    color: 'from-yellow-500/20 to-amber-500/20 text-yellow-400 border-yellow-500/30'
  },
  {
    name: 'Finance AI',
    icon: DollarSign,
    count: '25 Tools',
    description: 'Algorithmic market analysis, automated bookkeeping, fraud detection, and portfolio optimization.',
    color: 'from-emerald-500/20 to-green-500/20 text-emerald-400 border-emerald-500/30'
  },
  {
    name: 'Agentic AI',
    icon: Bot,
    count: '16 Tools',
    description: 'Autonomous goal-driven agents capable of multi-step task execution, tool use, and environment interaction.',
    color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30'
  },
  {
    name: 'Customer Support',
    icon: MessageSquare,
    count: '18 Tools',
    description: 'Omnichannel customer support bots, automated resolution ticket triaging, and sentiment analysis.',
    color: 'from-teal-500/20 to-cyan-500/20 text-teal-400 border-teal-500/30'
  },
  {
    name: 'Legal AI',
    icon: Scale,
    count: '18 Tools',
    description: 'Contract analysis, regulatory compliance monitoring, legal research drafting, and clause review.',
    color: 'from-slate-500/20 to-zinc-500/20 text-slate-300 border-slate-500/30'
  },
  {
    name: 'Healthcare AI',
    icon: HeartPulse,
    count: '17 Tools',
    description: 'Clinical documentation helpers, medical imaging diagnosis support, and drug discovery acceleration.',
    color: 'from-red-500/20 to-rose-500/20 text-red-400 border-red-500/30'
  },
  {
    name: 'Cybersecurity AI',
    icon: ShieldCheck,
    count: '12 Tools',
    description: 'Threat hunting, vulnerability scanning, automated zero-day detection, and identity verification.',
    color: 'from-red-600/20 to-orange-600/20 text-red-400 border-red-600/30'
  },
  {
    name: 'Conversational AI',
    icon: Bot,
    count: '5 Tools',
    description: 'Flagship reasoning assistants including ChatGPT, Claude, Gemini, and Character.AI.',
    color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30'
  },
  {
    name: 'Web Builder',
    icon: Globe,
    count: '5 Tools',
    description: 'Full-stack web app generation, landing page builders, and design-to-code synthesis engines.',
    color: 'from-orange-500/20 to-amber-500/20 text-orange-400 border-orange-500/30'
  }
];

export default function Categories() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3">
          <Layers className="w-8 h-8 text-violet-400" />
          AI Tools Categories
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Explore specialized AI applications organized across 18+ functional disciplines and industries.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORY_META.map(cat => {
          const Icon = cat.icon;
          return (
            <div key={cat.name} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-all group border border-white/10 hover:border-violet-500/30">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} border flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-violet-300">
                    {cat.count}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {cat.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5">
                <Link
                  to={`/tools?category=${encodeURIComponent(cat.name)}`}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-violet-600 hover:text-white border border-white/10 text-violet-300 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  Browse {cat.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
