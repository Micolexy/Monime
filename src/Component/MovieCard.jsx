import "./MovieCard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function MovieCard({ movie }) {
  const [isFav, setIsFav] = useState(false);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/details/${movie.id}`, { state: movie });
  };

  //  Check if already in favorites
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = stored.find((item) => item.id === movie.id);
    setIsFav(!!exists);
  }, [movie.id]);

  //  Toggle favorite
 const handleFavorite = () => {
  let stored = JSON.parse(localStorage.getItem("favorites")) || [];

  if (isFav) {
    stored = stored.filter((item) => item.id !== movie.id);
  } else {
    stored.push(movie);
  }

  localStorage.setItem("favorites", JSON.stringify(stored));
  setIsFav(!isFav);

  
  window.dispatchEvent(new Event("favoritesUpdated"));
};

  return (
    <div className="card" onClick={handleClick}>
      {/* BUTTON */}
      <img
        src={isFav ? "/icons/favorite.png" : "/icons/not-favorite.png"}
        className="fav-btn"
        onClick={(e) => {
          e.stopPropagation(); 
          handleFavorite();
        }}
      />

    
      <img src={movie.poster || "/icons/no-image.png"} alt={movie.title} />

      {/* information */}
      <div className="info">
        <h3>{movie.title}</h3>
        <p>
          ⭐ {movie.rating || "N/A"} • {movie.year || "—"}
        </p>
      </div>
    </div>
  );
}
