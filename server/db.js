import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDir = path.join(__dirname, 'data');
const dbFile = path.join(dbDir, 'db.json');

const KNOWN_DOMAINS = {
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

function getToolDomain(name = '') {
  const clean = name.toLowerCase().trim();
  if (KNOWN_DOMAINS[clean]) return KNOWN_DOMAINS[clean];
  const domainMatch = name.match(/([a-zA-Z0-9-]+\.(ai|com|io|app|dev|net|co|art|chat|so|org|tech|us|me))/i);
  if (domainMatch) return domainMatch[1].toLowerCase();
  const stripped = clean.replace(/[^a-z0-9]/g, '');
  return `${stripped}.com`;
}

let state = {
  tools: [],
  reviews: [],
  favorites: [],
  submissions: []
};

function saveDb() {
  try {
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    fs.writeFileSync(dbFile, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving db.json:', err);
  }
}

function loadDb() {
  try {
    if (fs.existsSync(dbFile)) {
      const data = fs.readFileSync(dbFile, 'utf8');
      state = { ...state, ...JSON.parse(data) };
    }
  } catch (err) {
    console.error('Error loading db.json:', err);
  }
}

function findAiToolsFile() {
  const candidatePaths = [
    path.join(__dirname, '..', 'AI Tools', 'top_100_ai_tools_2026.json'),
    path.join(__dirname, '..', 'dist', 'AI Tools', 'top_100_ai_tools_2026.json'),
    path.join(__dirname, '..', 'public', 'AI Tools', 'top_100_ai_tools_2026.json'),
    path.join(__dirname, '..', 'src', 'data', 'top_100_ai_tools_2026.json'),
  ];
  for (const p of candidatePaths) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

export async function initDb() {
  loadDb();

  const aiToolsPath = findAiToolsFile();
  if (aiToolsPath) {
    try {
      console.log(`Loading AI Tools dataset from: ${aiToolsPath}`);
      const raw = fs.readFileSync(aiToolsPath, 'utf8');
      const aiTools = JSON.parse(raw);

      state.tools = aiTools.map((t, idx) => {
        const name = t.Tool_Name || t.name || `Tool ${idx + 1}`;
        const cleanSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        const id = cleanSlug ? `${cleanSlug}-${t.Rank || idx + 1}` : `tool-${idx + 1}`;
        
        const primaryCat = t.Primary_Category || 'Productivity';
        const subCat = t.Sub_Category || '';
        const domain = getToolDomain(name);
        const iconUrl = `https://unavatar.io/${domain}`;
        const websiteUrl = t.Website || `https://${domain}`;
        
        const rating = Number(t.User_Rating) || Number((4.0 + (Math.sin(idx) * 0.8 + 0.8)).toFixed(1));
        const traffic = Number(t.Monthly_Traffic_Est) || 0;
        const activeUsers = Number(t.Active_Users_Est) || 0;
        const agenticScore = Number(t.Agentic_Capability_Score) || 5.0;
        const rank = Number(t.Rank) || (idx + 1);
        const pricing = t.Pricing_Model || 'Freemium';
        const startingPrice = t.Starting_Price_USD !== undefined ? Number(t.Starting_Price_USD) : 0;
        const releaseYear = t.Release_Year || 2023;
        const apiAvailable = t.API_Available || 'Yes';
        const desc = t.Description || `${name} is an advanced AI system for ${primaryCat} and ${subCat}.`;

        const features = [
          `${primaryCat} capability`,
          subCat ? `Specialized in ${subCat}` : 'Intelligent automation',
          `API Integration: ${apiAvailable}`,
          startingPrice === 0 ? 'Free tier available' : `Starts at $${startingPrice}/mo`,
          `Agentic score: ${agenticScore}/10`
        ];

        const tags = [primaryCat, subCat, pricing, apiAvailable === 'Yes' ? 'API' : null].filter(Boolean);

        return {
          id,
          rank,
          name,
          domain,
          tagline: subCat ? `${primaryCat} · ${subCat}` : desc.substring(0, 100),
          description: desc,
          category: primaryCat,
          sub_category: subCat,
          pricing,
          starting_price: startingPrice,
          monthly_traffic: traffic,
          active_users: activeUsers,
          agentic_score: agenticScore,
          release_year: releaseYear,
          api_available: apiAvailable,
          url: websiteUrl,
          image: iconUrl,
          icon: iconUrl,
          rating,
          reviews_count: Math.floor(rank < 20 ? (500 - rank * 15) : (50 + (idx % 25))),
          views: traffic ? Math.floor(traffic / 500) : (5000 - idx * 8),
          upvotes: Math.floor(rank < 20 ? (2500 - rank * 80) : (120 + (idx % 80))),
          featured: rank <= 12 ? 1 : 0,
          ai_summary: `${name} is ranked #${rank} in global AI tools, excelling in ${primaryCat} (${subCat}). It offers an agentic capability rating of ${agenticScore}/10 and ${pricing} pricing with ${apiAvailable === 'Yes' ? 'full API support' : 'standalone platform access'}.`,
          alternatives: [],
          features,
          tags,
          created_at: new Date(Date.now() - idx * 3600000).toISOString()
        };
      });

      console.log(`Successfully seeded ${state.tools.length} AI Tools into database.`);
    } catch (err) {
      console.error('Error reading and processing AI Tools JSON:', err);
    }
  }

  // Seed Reviews if empty
  if (!state.reviews || state.reviews.length === 0) {
    state.reviews = [
      {
        id: 'rev-1',
        tool_id: state.tools[0]?.id || 'chatgpt-1',
        user_name: 'Alex Rivera',
        rating: 5,
        title: 'Unbeatable for daily productivity',
        comment: 'Has become an indispensable daily tool for drafting emails, debugging code, and brainstorming technical architectures.',
        created_at: new Date().toISOString()
      },
      {
        id: 'rev-2',
        tool_id: state.tools[1]?.id || 'gemini-2',
        user_name: 'Sarah Chen',
        rating: 5,
        title: 'Multimodal analysis is unmatched!',
        comment: 'High performance across text and image processing with seamless ecosystem integration.',
        created_at: new Date().toISOString()
      },
      {
        id: 'rev-3',
        tool_id: state.tools[2]?.id || 'canva-ai-3',
        user_name: 'Michael Vance',
        rating: 5,
        title: 'Doubled our design velocity',
        comment: 'The AI generation features make visual mockups and layouts effortless for our team.',
        created_at: new Date().toISOString()
      }
    ];
  }

  saveDb();
}

export function getDbState() {
  return state;
}

export function saveDbState() {
  saveDb();
}
