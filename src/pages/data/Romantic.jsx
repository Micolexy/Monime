import { useEffect, useState } from "react";
import { MovieCard } from "../../Component/MovieCard";
import "./AllGrid.css";

const API_KEY = "bd78d6aed0dbcff38c1c596c7f4fb60f";

export function Romantic() {
  const [romance, setRomance] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRomance = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=10749&page=${page}`
        );
        const data = await res.json();

        setRomance((prev) => [
          ...prev,
          ...(data.results || []).map((m) => ({
            id: "rom-" + m.id,
            title: m.title,
            poster: m.poster_path
              ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
              : "/icons/no-image.png",
            rating: m.vote_average,
            year: m.release_date?.split("-")[0],
            overview: m.overview,
            type: "movie",
          })),
        ]);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchRomance();
  }, [page]);

  return (
    <div className="page">
      <title>Romantic Movies</title>
      <h2>Romantic Movies</h2>

      <div className="grid">
        {romance.map((item) => (
          <MovieCard key={item.id} movie={item} />
        ))}
      </div>
       {loading && <div className="spinner"></div>}

      <button className="load-btn" onClick={() => setPage((p) => p + 1)}>
        Load More
      </button>
    </div>
  );
}