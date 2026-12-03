export const BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://api.newsexplorer.okzk.com"
    : "http://localhost:3000";
