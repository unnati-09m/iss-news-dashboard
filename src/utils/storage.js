const CHAT_KEY = 'iss_dashboard_chat';
const NEWS_CACHE_KEY = 'iss_dashboard_news_cache';
const NEWS_CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// ─── Chat History ────────────────────────────────────────────────────────────

export function loadChatHistory() {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages) {
  try {
    // Keep only the last 50 messages to avoid storage bloat
    const trimmed = messages.slice(-50);
    localStorage.setItem(CHAT_KEY, JSON.stringify(trimmed));
  } catch {
    // Silently fail if storage is full
  }
}

export function clearChatHistory() {
  localStorage.removeItem(CHAT_KEY);
}

// ─── News Cache ───────────────────────────────────────────────────────────────

export function loadNewsCache(query = 'space') {
  try {
    const raw = localStorage.getItem(`${NEWS_CACHE_KEY}_${query}`);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > NEWS_CACHE_TTL) return null; // expired
    return data;
  } catch {
    return null;
  }
}

export function saveNewsCache(articles, query = 'space') {
  try {
    localStorage.setItem(
      `${NEWS_CACHE_KEY}_${query}`,
      JSON.stringify({ data: articles, timestamp: Date.now() })
    );
  } catch {
    // Silently fail
  }
}
