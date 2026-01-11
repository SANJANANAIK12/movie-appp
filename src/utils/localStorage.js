export const getFavorites = () => {
  const favorites = localStorage.getItem("favorites");
  return favorites ? JSON.parse(favorites) : [];
};

export const addToFavorites = (movie) => {
  const favorites = getFavorites();

  // avoid duplicates
  const exists = favorites.find((fav) => fav.imdbID === movie.imdbID);
  if (!exists) {
    favorites.push(movie);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
};

export const removeFromFavorites = (id) => {
  const favorites = getFavorites().filter(
    (movie) => movie.imdbID !== id
  );
  localStorage.setItem("favorites", JSON.stringify(favorites));
};


