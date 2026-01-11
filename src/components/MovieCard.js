import { Link } from "react-router-dom";
import { addToFavorites } from "../utils/localStorage";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} width="200" />

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>

      <button onClick={() => addToFavorites(movie)}>
        Add to Favorites ❤️
      </button>

      <br />
      <Link to={`/movie/${movie.imdbID}`}>View Details</Link>
    </div>
  );
}

export default MovieCard;

