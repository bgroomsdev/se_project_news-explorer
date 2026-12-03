import {
  NEWS_API_URL,
  SEARCH_DAYS_RANGE,
  NEWS_PAGE_SIZE,
} from "./constants.js";

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

function getPastWeekRange() {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - SEARCH_DAYS_RANGE);

  return {
    from: from.toISOString().split("T")[0],
    to: to.toISOString().split("T")[0],
  };
}

export function getNewsArticles(keyword) {
  const { from, to } = getPastWeekRange();
  const url = `${NEWS_API_URL}?q=${encodeURIComponent(
    keyword,
  )}&from=${from}&to=${to}&pageSize=${NEWS_PAGE_SIZE}&apiKey=${API_KEY}`;

  return fetch(url).then((res) => {
    if (!res.ok) {
      return Promise.reject(`Error: ${res.status}`);
    }
    return res.json();
  });
}
