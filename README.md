# 🎬 Movie Search App

A simple and responsive **Movie Search App** built with **React** and the **TMDB API**. Users can search for movies by name and view movie posters, titles, and descriptions. The application also includes a **Load More** feature to fetch additional movie results without replacing the existing results.

## ✨ Features

* 🔍 Search movies by name
* 🎬 Fetch movie data using the TMDB API
* 🖼️ Display movie posters
* 📝 Display movie titles and descriptions
* ⏳ Loading state while fetching movies
* ⚠️ Error handling for failed requests
* ➕ Load More functionality
* 📱 Responsive movie grid
* ⚛️ Built with React
* 🧭 React Router setup

## 🛠️ Technologies Used

* **React**
* **JavaScript**
* **TMDB API**
* **React Router DOM**
* **CSS**
* **Vite**

## 🔎 How It Works

1. The user enters a movie name in the search bar.
2. The application sends a request to the TMDB API.
3. TMDB returns matching movie data.
4. The movie results are stored in React state.
5. React displays the movies as cards.
6. Each card shows the movie poster, title, and description.
7. When the user clicks **Load More**, the application requests the next page of results.
8. The new results are added to the existing movies instead of replacing them.

## 📄 Load More

The application uses TMDB's paginated search results.

For example:

```text
Page 1
   ↓
Movie 1
Movie 2
Movie 3
...
   ↓
Load More
   ↓
Page 2
   ↓
New movies are added
```

This allows users to continue browsing movies without losing the results they already loaded.