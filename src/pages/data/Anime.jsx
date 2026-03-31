import { useEffect, useState } from "react";
import { MovieCard } from "../../Component/MovieCard";
import "./AllGrid.css";

export function Anime() {
  const [anime, setAnime] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchAnime = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.jikan.moe/v4/anime?page=${page}`
      );
      const data = await res.json();

      setAnime((prev) => [
        ...prev,
        ...(data.data || []).map((a) => ({
          id: "a-" + a.mal_id,
          title: a.title,
          poster: a.images.jpg.image_url,
          rating: a.score,
          year: a.year,
          overview: a.synopsis,
          type: "anime",
        })),
      ]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  fetchAnime();
}, [page]);

  return (
    <div className="page">
      <h2>Anime</h2>

      <div className="grid">
        {anime.map((item) => (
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