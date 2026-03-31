import { useLocation, useNavigate } from "react-router-dom";
import "./Details.css";

export function Details() {
  const { state: movie } = useLocation();
  const navigate = useNavigate();

  if (!movie) {
    return <p>No data found</p>;
  }

  return (
    <div className="details">
      
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-content">
        <img src={movie.poster} alt={movie.title} />

        <div className="info">
          <h1>{movie.title}</h1>
          <p className="rating">⭐ {movie.rating}</p>
          <p className="year">{movie.year}</p>

          <p className="overview">
            {movie.overview || "No description available."}
          </p>

         
          <div className="watch">
            <h3>Where to Watch</h3>

            <a
              href={`https://www.google.com/search?q=watch+${movie.title}`}
              target="_blank"
            >
              Watch Online
            </a>

            <a
              href={`https://www.youtube.com/results?search_query=${movie.title}+full+movie`}
              target="_blank"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}