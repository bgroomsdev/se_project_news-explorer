# NewsExplorer Frontend

A responsive React web application that lets users search for recent news articles by keyword using the News API, create an account, and save articles to a personal reading list.

## Live Demo

Take a look at the [live demo](https://newsexplorer.okzk.com) hosted on a Google Cloud VM.

## Back End

The API for this project lives in [se_project_news-explorer-api](https://github.com/bgroomsdev/se_project_news-explorer-api) and is deployed at https://api.newsexplorer.okzk.com.

## Project Pitch

Check out [this video](https://drive.google.com/file/d/1-WprCMXJXJWVVSO_Rk6eV7Gex7jTOZVD/view?usp=sharing), where I describe my project and its features.

## Features

- Search worldwide news articles from the past 7 days via News API
- View search results with 3-card pagination ("Show more")
- User authentication with a back end API (`Sign up` and `Sign in` modals with form validation and server error messages)
- Save and delete articles on the protected `/saved-news` route with dynamic keyword summaries
- Responsive layout across desktop (`1440px`), tablet (`768px`), and mobile (`320px`) screens

## Screenshots

### Main Page

![Main Page](<./screenshots/MainPage(News).png>)

### Saved Articles

![Saved Articles](<./screenshots/SavedArticles(News).png>)

### Sign Up Modal

![Sign Up Modal](<./screenshots/SignUp(News).png>)

## Technologies Used

- React 19 & React Router
- Vite
- HTML5 & CSS3 (BEM methodology, Flexbox, CSS Grid, Media Queries)
- News API
- Node
