import axios from 'axios';

// ─── Base Clients ─────────────────────────────────────────────────────────────

const issClient = axios.create({ baseURL: 'https://api.wheretheiss.at/v1' });
const astronautClient = axios.create({ baseURL: 'http://api.open-notify.org' });
const newsClient = axios.create({ baseURL: 'https://gnews.io/api/v4' });
const hfClient = axios.create({ baseURL: 'https://api-inference.huggingface.co' });

// ─── ISS Location ─────────────────────────────────────────────────────────────

/**
 * Fetch the current ISS position.
 * @returns {{ lat: number, lon: number, altitude: number, velocity: number, timestamp: number }}
 */
export async function fetchISSLocation() {
  const { data } = await issClient.get('/satellites/25544');
  return {
    lat: data.latitude,
    lon: data.longitude,
    altitude: Math.round(data.altitude),
    velocity: Math.round(data.velocity),
    timestamp: Date.now(),
  };
}

// ─── Astronauts ───────────────────────────────────────────────────────────────

/**
 * Fetch the list of astronauts currently in space.
 * @returns {Array<{ name: string, craft: string }>}
 */
export async function fetchAstronauts() {
  const { data } = await astronautClient.get('/astros.json');
  return data.people || [];
}

// ─── News ─────────────────────────────────────────────────────────────────────

/**
 * Fetch space-related news articles via GNews API.
 * @param {string} query - Search term
 * @param {number} max   - Maximum number of articles
 * @returns {Array}
 */
export async function fetchNews(query = 'space NASA', max = 12) {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  if (!apiKey || apiKey === 'your_gnews_api_key_here') {
    throw new Error('VITE_NEWS_API_KEY is not configured in .env');
  }
  const { data } = await newsClient.get('/search', {
    params: { q: query, max, lang: 'en', token: apiKey },
  });
  return data.articles || [];
}

// ─── AI Chat ──────────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are AstroAI, an expert space science assistant embedded in an ISS Live Dashboard.
You have deep knowledge of astronomy, the International Space Station, space missions, and physics.
Keep responses concise (2–4 sentences), informative, and engaging. Use markdown formatting for lists.
If asked about current ISS position or data, remind the user to check the live dashboard panels.`;

/**
 * Send a message to Mistral-7B via Hugging Face Inference API.
 * @param {Array<{ role: string, content: string }>} messages - Chat history
 * @returns {string} The AI's response text
 */
export async function sendChatMessage(messages) {
  const token = import.meta.env.VITE_AI_TOKEN;
  if (!token || token === 'your_huggingface_token_here') {
    throw new Error('VITE_AI_TOKEN is not configured in .env');
  }

  // Build the prompt in Mistral instruction format
  const conversationHistory = messages
    .filter((m) => m.role !== 'system')
    .slice(-10) // last 10 messages for context window
    .map((m) => {
      if (m.role === 'user') return `[INST] ${m.content} [/INST]`;
      return m.content;
    })
    .join('\n');

  const prompt = `${SYSTEM_PROMPT}\n\n${conversationHistory}`;

  const { data } = await hfClient.post(
    '/models/mistralai/Mistral-7B-Instruct-v0.2',
    { inputs: prompt, parameters: { max_new_tokens: 512, temperature: 0.7, return_full_text: false } },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  const generated = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text;
  return generated?.trim() || 'I could not generate a response. Please try again.';
}
