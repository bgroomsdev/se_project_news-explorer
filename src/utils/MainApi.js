import { BASE_URL } from "./constants";

const checkResponse = (res) => {
  if (res.ok) {
    return res.json();
  }
  return res
    .json()
    .catch(() => ({}))
    .then((body) =>
      Promise.reject(new Error(body.message || `Error: ${res.status}`)),
    );
};

const request = (endpoint, options) =>
  fetch(`${BASE_URL}${endpoint}`, options).then(checkResponse);

const authHeaders = (token) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
});

export const register = (email, password, name) =>
  request("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, name }),
  });

export const authorize = (email, password) =>
  request("/signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

export const checkToken = (token) =>
  request("/users/me", { headers: authHeaders(token) });

export const getSavedArticles = (token) =>
  request("/articles", { headers: authHeaders(token) });

export const saveArticle = (article, token) =>
  request("/articles", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(article),
  });

export const deleteArticle = (articleId, token) =>
  request(`/articles/${articleId}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
