const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const SCRAPER_BASE = (import.meta.env.VITE_SCRAPER_BASE_URL || "http://127.0.0.1:8080").replace(/\/+$/, "");

export const API = {
  auth: `${BASE}/api/auth`,
  chat: `${BASE}/api/chat`,
  aiImage: `${BASE}/api/ai/image`,
  aiVoice: `${BASE}/api/ai/voice`,
  weather: `${BASE}/api/weather`,
  contact: `${BASE}/api/contact`,
  news: `${SCRAPER_BASE}/api/news`,
  scrape: `${SCRAPER_BASE}/api/scrape`,
};

export default BASE;
