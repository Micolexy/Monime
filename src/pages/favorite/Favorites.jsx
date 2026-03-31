import { useEffect, useState } from "react";
import { MovieCard } from "../../Component/MovieCard";
import "./Favorites.css";

export function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = () => {
      const stored = JSON.parse(localStorage.getItem("favorites")) || [];
      setFavorites(stored);
    };

    loadFavorites();

    window.addEventListener("favoritesUpdated", loadFavorites);

    return () => window.removeEventListener("favoritesUpdated", loadFavorites);
  }, []);

  return (
    
    <div className="section">
      <title>Favorite</title>
      <h2 className="fav-text">My Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorites yet </p>
      ) : (
        <div className="search-row">
          {" "}
          
          {favorites.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      )}
    </div>
  );
}
