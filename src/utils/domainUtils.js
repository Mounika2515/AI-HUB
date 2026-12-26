import { 
  Bot, Code, Cpu, Sparkles, Brain, Mic, Video, Zap, ShieldCheck, DollarSign, 
  Briefcase, HeartPulse, ShoppingCart, MessageSquare, GraduationCap, Globe, Scale, 
  PenTool, Workflow
} from 'lucide-react';

export const KNOWN_DOMAINS = {
  'chatgpt': 'chatgpt.com',
  'gemini': 'gemini.google.com',
  'canva ai': 'canva.com',
  'character.ai': 'character.ai',
  'claude': 'claude.ai',
  'google workspace ai': 'workspace.google.com',
  'perplexity ai': 'perplexity.ai',
  'grammarly': 'grammarly.com',
  'microsoft 365 copilot': 'microsoft.com',
  'github copilot': 'github.com',
  'teams copilot': 'microsoft.com',
  'hubspot ai': 'hubspot.com',
  'midjourney': 'midjourney.com',
  'deepl': 'deepl.com',
  'adobe firefly': 'adobe.com',
  'duolingo max': 'duolingo.com',
  'wix adi': 'wix.com',
  'zoom ai companion': 'zoom.us',
  'stable diffusion': 'stability.ai',
  'notion ai': 'notion.so',
  'salesforce einstein': 'salesforce.com',
  'dall-e 3': 'openai.com',
  'replit ai': 'replit.com',
  'elevenlabs': 'elevenlabs.io',
  'zapier ai': 'zapier.com',
  'hugging face': 'huggingface.co',
  'remove.bg': 'remove.bg',
  'wolfram alpha': 'wolframalpha.com',
  'remini': 'remini.ai',
  'jira ai': 'atlassian.com',
  'cursor': 'cursor.com',
  'suno ai': 'suno.ai',
  'runway': 'runwayml.com',
  'jasper': 'jasper.ai',
  'copy.ai': 'copy.ai',
  'leonardo.ai': 'leonardo.ai',
  'v0.dev': 'v0.dev',
  'bolt.new': 'bolt.new',
  'windsurf': 'codeium.com',
  'devin': 'cognition.ai',
  'phind': 'phind.com',
  'luma ai': 'lumalabs.ai',
  'pika': 'pika.art',
  'kling ai': 'klingai.com',
  'heygen': 'heygen.com',
  'synthesia': 'synthesia.io',
  'otter.ai': 'otter.ai',
  'fireflies.ai': 'fireflies.ai',
  'glean': 'glean.com',
  'gamma': 'gamma.app',
  'gamma app': 'gamma.app',
  'tome': 'tome.app',
  'make': 'make.com',
  'langchain': 'langchain.com',
  'llamaindex': 'llamaindex.ai',
  'mistral ai': 'mistral.ai',
  'grok': 'x.ai',
  'poe': 'poe.com',
  'descript': 'descript.com',
  'tabnine': 'tabnine.com',
  'codeium': 'codeium.com',
  'aider': 'aider.chat',
  'tavily': 'tavily.com',
  'replicate': 'replicate.com',
  'together ai': 'together.ai',
  'groq': 'groq.com',
  'ollama': 'ollama.com',
  'cohere': 'cohere.com',
  'anthropic': 'anthropic.com',
  'openai': 'openai.com',
  'flux': 'blackforestlabs.ai',
  'civitai': 'civitai.com',
  'quillbot': 'quillbot.com',
  'writesonic': 'writesonic.com',
  'invideo': 'invideo.io',
  'capcut ai': 'capcut.com',
  'beautiful.ai': 'beautiful.ai',
  'pitch': 'pitch.com',
  'loom ai': 'loom.com',
  'asana intelligence': 'asana.com',
  'monday ai': 'monday.com',
  'clickup ai': 'clickup.com',
  'intercom ai': 'intercom.com',
  'zendesk ai': 'zendesk.com',
  'drift ai': 'drift.com',
  'drift': 'drift.com',
  'freshworks freddy': 'freshworks.com',
  'surfer seo': 'surferseo.com',
  'semrush ai': 'semrush.com',
  'ahrefs ai': 'ahrefs.com',
  'soundraw': 'soundraw.io',
  'mubert': 'mubert.com',
  'udio': 'udio.com',
  'audiocraft': 'meta.com',
  'meta ai': 'meta.ai',
  'apple intelligence': 'apple.com',
  'amazon q': 'aws.amazon.com',
  'databricks ai': 'databricks.com',
  'snowflake cortex': 'snowflake.com',
  'pinecone': 'pinecone.io',
  'weaviate': 'weaviate.io',
  'qdrant': 'qdrant.tech',
  'chromadb': 'trychroma.com',
  'flowise': 'flowiseai.com',
  'dify': 'dify.ai',
  'langflow': 'langflow.org',
  'chainlit': 'chainlit.io',
  'streamlit': 'streamlit.io',
  'gradio': 'gradio.app'
};

export function getToolDomain(name = '', url = '') {
  if (url) {
    try {
      const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      // fallback
    }
  }

  const clean = name.toLowerCase().trim();
  if (KNOWN_DOMAINS[clean]) {
    return KNOWN_DOMAINS[clean];
  }

  const domainMatch = name.match(/([a-zA-Z0-9-]+\.(ai|com|io|app|dev|net|co|art|chat|so|org|tech|us|me))/i);
  if (domainMatch) {
    return domainMatch[1].toLowerCase();
  }

  const stripped = clean.replace(/[^a-z0-9]/g, '');
  return `${stripped}.com`;
}

export const CATEGORY_ICONS = {
  'Conversational AI': { icon: Bot, bg: 'from-blue-600/30 to-indigo-600/30 text-blue-400 border-blue-500/30' },
  'Coding Assistant': { icon: Code, bg: 'from-cyan-600/30 to-blue-600/30 text-cyan-400 border-cyan-500/30' },
  'Developer Tools': { icon: Cpu, bg: 'from-emerald-600/30 to-teal-600/30 text-emerald-400 border-emerald-500/30' },
  'Image Generation': { icon: Sparkles, bg: 'from-sky-600/30 to-blue-600/30 text-sky-400 border-sky-500/30' },
  'Video Generation': { icon: Video, bg: 'from-indigo-600/30 to-cyan-600/30 text-indigo-400 border-indigo-500/30' },
  'Audio & Voice': { icon: Mic, bg: 'from-rose-600/30 to-pink-600/30 text-rose-400 border-rose-500/30' },
  'Research & Search': { icon: Brain, bg: 'from-amber-600/30 to-orange-600/30 text-amber-400 border-amber-500/30' },
  'Productivity': { icon: Zap, bg: 'from-yellow-600/30 to-amber-600/30 text-yellow-400 border-yellow-500/30' },
  'Marketing': { icon: Sparkles, bg: 'from-fuchsia-600/30 to-pink-600/30 text-fuchsia-400 border-fuchsia-500/30' },
  'Writing & Content': { icon: PenTool, bg: 'from-violet-600/30 to-purple-600/30 text-violet-400 border-violet-500/30' },
  'Agentic AI': { icon: Workflow, bg: 'from-purple-600/30 to-indigo-600/30 text-purple-400 border-purple-500/30' },
  'Finance AI': { icon: DollarSign, bg: 'from-emerald-600/30 to-green-600/30 text-emerald-400 border-emerald-500/30' },
  'Cybersecurity AI': { icon: ShieldCheck, bg: 'from-red-600/30 to-orange-600/30 text-red-400 border-red-600/30' },
  'Healthcare AI': { icon: HeartPulse, bg: 'from-rose-600/30 to-red-600/30 text-rose-400 border-rose-500/30' },
  'Legal AI': { icon: Scale, bg: 'from-slate-600/30 to-zinc-600/30 text-slate-300 border-slate-500/30' },
  'Customer Support': { icon: MessageSquare, bg: 'from-teal-600/30 to-cyan-600/30 text-teal-400 border-teal-500/30' },
  'Automation': { icon: Zap, bg: 'from-amber-600/30 to-yellow-600/30 text-amber-400 border-amber-500/30' },
  'Education': { icon: GraduationCap, bg: 'from-lime-600/30 to-green-600/30 text-lime-400 border-lime-500/30' },
  'E-commerce AI': { icon: ShoppingCart, bg: 'from-blue-600/30 to-sky-600/30 text-blue-400 border-blue-500/30' },
  'HR & Recruiting': { icon: Briefcase, bg: 'from-purple-600/30 to-pink-600/30 text-purple-400 border-purple-500/30' },
  'Web Builder': { icon: Globe, bg: 'from-orange-600/30 to-amber-600/30 text-orange-400 border-orange-500/30' },
  'Translation': { icon: Globe, bg: 'from-teal-600/30 to-blue-600/30 text-teal-400 border-teal-500/30' }
};
