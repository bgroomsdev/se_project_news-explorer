import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";
import "./App.css";
import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import SavedNews from "../SavedNews/SavedNews.jsx";
import Footer from "../Footer/Footer.jsx";
import LoginModal from "../LoginModal/LoginModal.jsx";
import RegisterModal from "../RegisterModal/RegisterModal.jsx";
import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import { getNewsArticles } from "../../utils/NewsApi.js";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.jsx";
import * as mainApi from "../../utils/MainApi.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: "", email: "" });
  const [activeModal, setActiveModal] = useState("");
  const [articles, setArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [isAuthChecked, setIsAuthChecked] = useState(
    () => !localStorage.getItem("jwt"),
  );
  const [authError, setAuthError] = useState("");
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) return;

    mainApi
      .checkToken(token)
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch(() => {
        localStorage.removeItem("jwt");
      })
      .finally(() => {
        setIsAuthChecked(true);
      });
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    mainApi
      .getSavedArticles(localStorage.getItem("jwt"))
      .then((saved) => setSavedArticles(saved))
      .catch(() =>
        setApiError("Something went wrong. Please try again later."),
      );
  }, [isLoggedIn]);

  function closeAllModals() {
    setActiveModal("");
    setAuthError("");
  }

  function handleRegister({ email, password, name }) {
    mainApi
      .register(email, password, name)
      .then(() => {
        setActiveModal("success");
      })
      .catch((err) => setAuthError(err.message));
  }

  function handleLogin({ email, password }) {
    mainApi
      .authorize(email, password)
      .then((data) => {
        localStorage.setItem("jwt", data.token);
        return mainApi.checkToken(data.token);
      })
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        closeAllModals();
      })
      .catch((err) => setAuthError(err.message));
  }

  function handleLogout() {
    setApiError("");
    localStorage.removeItem("jwt");
    setCurrentUser({ name: "", email: "" });
    setSavedArticles([]);
    setIsLoggedIn(false);
    navigate("/");
  }

  function handleSearch(keyword) {
    setIsLoading(true);
    setHasSearched(true);
    setSearchError("");

    getNewsArticles(keyword)
      .then((data) => {
        const formattedKeyword =
          keyword.charAt(0).toUpperCase() + keyword.slice(1);
        const filtered = (data.articles || [])
          .filter((item) => item.title && item.title !== "[Removed]")
          .map((item) => ({
            ...item,
            keyword: formattedKeyword,
          }));
        setArticles(filtered);
      })
      .catch(() => {
        setSearchError(
          "Sorry, something went wrong during the request. Please try again later.",
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  function handleSaveArticle(article) {
    setApiError("");
    if (!isLoggedIn) {
      setActiveModal("login");
      return;
    }

    const token = localStorage.getItem("jwt");
    const existingSaved = savedArticles.find(
      (saved) => saved.link === article.url,
    );

    if (existingSaved) {
      mainApi
        .deleteArticle(existingSaved._id, token)
        .then(() => {
          setSavedArticles((prev) =>
            prev.filter((saved) => saved._id !== existingSaved._id),
          );
        })
        .catch(() =>
          setApiError("Something went wrong. Please try again later."),
        );
    } else {
      const newArticle = {
        keyword: article.keyword,
        title: article.title,
        text: article.description,
        date: article.publishedAt,
        source: article.source.name,
        link: article.url,
        image: article.urlToImage,
      };
      mainApi
        .saveArticle(newArticle, token)
        .then((savedCard) => {
          setSavedArticles((prev) => [savedCard, ...prev]);
        })
        .catch(() =>
          setApiError("Something went wrong. Please try again later."),
        );
    }
  }

  function handleDeleteArticle(articleToDelete) {
    setApiError("");
    mainApi
      .deleteArticle(articleToDelete._id, localStorage.getItem("jwt"))
      .then(() => {
        setSavedArticles((prev) =>
          prev.filter((saved) => saved._id !== articleToDelete._id),
        );
      })
      .catch(() =>
        setApiError("Something went wrong. Please try again later."),
      );
  }

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Header
          isLoggedIn={isLoggedIn}
          onSignInClick={() => setActiveModal("login")}
          onLogoutClick={handleLogout}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Main
                articles={articles}
                savedArticles={savedArticles}
                isLoading={isLoading}
                hasSearched={hasSearched}
                searchError={searchError}
                isLoggedIn={isLoggedIn}
                onSearch={handleSearch}
                onSaveArticle={handleSaveArticle}
              />
            }
          />
          <Route
            path="/saved-news"
            element={
              <ProtectedRoute
                isLoggedIn={isLoggedIn}
                isAuthChecked={isAuthChecked}
                onUnauthorized={() => setActiveModal("login")}
              >
                <SavedNews
                  savedArticles={savedArticles}
                  onDeleteArticle={handleDeleteArticle}
                />
              </ProtectedRoute>
            }
          />
        </Routes>

        {apiError && (
          <p className="page__error" role="alert">
            {apiError}
          </p>
        )}

        <Footer />

        {activeModal === "login" && (
          <LoginModal
            isOpen
            onClose={closeAllModals}
            onLogin={handleLogin}
            onSwitchToRegister={() => {
              setAuthError("");
              setActiveModal("register");
            }}
            errorMessage={authError}
          />
        )}

        {activeModal === "register" && (
          <RegisterModal
            isOpen
            onClose={closeAllModals}
            onRegister={handleRegister}
            onSwitchToLogin={() => {
              setAuthError("");
              setActiveModal("login");
            }}
            errorMessage={authError}
          />
        )}

        <ModalWithForm
          title="Registration successfully completed!"
          name="success"
          isOpen={activeModal === "success"}
          onClose={closeAllModals}
          switchText="Sign in"
          onSwitchClick={() => setActiveModal("login")}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
