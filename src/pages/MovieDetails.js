import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "b094f28"; // keep your API key in quotes

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  const addToFavorites = () => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    favs.push(movie);
    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Added to Favorites");
  };

  return (
    <div>
      <img src={movie.Poster} alt={movie.Title} />
      <h2>{movie.Title}</h2>
      <p>{movie.Plot}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Rating:</b> {movie.imdbRating}</p>
      <p><b>Runtime:</b> {movie.Runtime}</p>
      <p><b>Actors:</b> {movie.Actors}</p>

      <button onClick={addToFavorites}>Add to Favorites</button>
    </div>
  );
}

export default MovieDetails;

