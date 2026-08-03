function MovieCard({ movie }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="movie-card">

      <img
        src={imageUrl}
        alt={movie.title}
      />

      <div className="movie-info">

        <h2>{movie.title}</h2>

        <p>
          {movie.overview || "No description available."}
        </p>

      </div>

    </div>
  );
}

export default MovieCard;