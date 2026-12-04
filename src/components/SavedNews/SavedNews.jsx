import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";

import "./SavedNews.css";
import NewsCard from "../NewsCard/NewsCard.jsx";

function SavedNews({ savedArticles, onDeleteArticle }) {
  const currentUser = useContext(CurrentUserContext);
  const keywordCounts = savedArticles.reduce((counts, article) => {
    if (!article.keyword) return counts;
    return { ...counts, [article.keyword]: (counts[article.keyword] || 0) + 1 };
  }, {});

  const rankedKeywords = Object.keys(keywordCounts).sort(
    (a, b) => keywordCounts[b] - keywordCounts[a],
  );

  function formatKeywords(keywords) {
    if (keywords.length === 0) return "";
    if (keywords.length <= 3) return keywords.join(", ");
    return `${keywords[0]}, ${keywords[1]}, and ${keywords.length - 2} more`;
  }

  return (
    <main className="saved-news">
      <section className="saved-news__header">
        <p className="saved-news__subtitle">Saved articles</p>
        <h1 className="saved-news__title">
          {currentUser.name}, you have {savedArticles.length} saved{" "}
          {savedArticles.length === 1 ? "article" : "articles"}
        </h1>
        {rankedKeywords.length > 0 && (
          <p className="saved-news__keywords">
            By keywords:{" "}
            <span className="saved-news__keywords-bold">
              {formatKeywords(rankedKeywords)}
            </span>
          </p>
        )}
      </section>

      {savedArticles.length > 0 && (
        <section className="saved-news__cards">
          <ul className="saved-news__cards-grid">
            {savedArticles.map((article) => (
              <NewsCard
                key={article._id}
                article={article}
                isLoggedIn={true}
                isSaved={true}
                isSavedNewsPage={true}
                onDeleteClick={onDeleteArticle}
              />
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default SavedNews;
