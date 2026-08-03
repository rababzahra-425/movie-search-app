import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import.meta.env.VITE_TMDB_API_KEY
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";

function Home() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchMovies() {

    if (search.trim() === "") {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");

    try {

      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${
          import.meta.env.VITE_TMDB_API_KEY
        }&query=${search}&page=1`
      );

      const data = await response.json();

      setMovies(data.results);
      setPage(1);

    } catch (error) {

      setError("Something went wrong.");

    }

    setLoading(false);
  }


  async function loadMore() {

    const nextPage = page + 1;

    setLoading(true);

    try {

      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${
          import.meta.env.VITE_TMDB_API_KEY
        }&query=${search}&page=${nextPage}`
      );

      const data = await response.json();

      setMovies([...movies, ...data.results]);

      setPage(nextPage);

    } catch (error) {

      setError("Could not load more movies.");

    }

    setLoading(false);
  }


  return (
    <div className="container">

      <h1>Movie Search App</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
        searchMovies={searchMovies}
      />

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {loading && (
        <p className="loading">
          Loading...
        </p>
      )}

      <div className="movie-grid">

        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}

      </div>

      {movies.length > 0 && (
        <button
          className="load-more"
          onClick={loadMore}
        >
          Load More
        </button>
      )}

    </div>
  );
}


function App() {

  return (
    <>
      <nav className="navbar">

        <Link to="/">
          Movie Search
        </Link>

      </nav>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

      </Routes>
    </>
  );
}


export default App;