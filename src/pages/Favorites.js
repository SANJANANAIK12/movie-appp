import { useEffect, useState } from "react";
import { getFavorites, removeFromFavorites } from "../utils/localStorage";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRemove = (id) => {
    removeFromFavorites(id);
    setFavorites(getFavorites());
  };

  return (
    <div>
      <h1>My Favorites ❤️</h1>

      {favorites.length === 0 && <p>No favorite movies yet</p>}

      <div className="movie-grid">
        {favorites.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img src={movie.Poster} alt={movie.Title} width="200" />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <button onClick={() => handleRemove(movie.imdbID)}>
              Remove ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;

const addToFavorites = (movie) => {
  const existing = JSON.parse(localStorage.getItem("favorites")) || [];
  localStorage.setItem("favorites", JSON.stringify([...existing, movie]));
};


