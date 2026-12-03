export const BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://api.newsexplorer.okzk.com"
    : "http://localhost:3000";

export const NEWS_API_URL =
  import.meta.env.MODE === "production"
    ? "https://news-api-proxy.up.railway.app/news/v2/everything"
    : "https://newsapi.org/v2/everything";

export const SEARCH_DAYS_RANGE = 7;
export const NEWS_PAGE_SIZE = 100;
