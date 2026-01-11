import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import "./Home.css";

const API_KEY = "b094f28";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Fetch movies function
  const fetchMovies = async (searchTerm) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  // 🔹 Load default movies when page opens
  useEffect(() => {
    fetchMovies("Avengers"); // default recommended movies
  }, []);

  // 🔹 Search button click
  const searchMovies = () => {
    if (!query.trim()) return;
    fetchMovies(query);
  };

  return (
    <div className="home">
      <h1>Movie App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
