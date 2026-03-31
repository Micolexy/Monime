import { useEffect, useState } from "react";
import { MovieCard } from "../../Component/MovieCard";
import "./AllGrid.css";

const API_KEY = "bd78d6aed0dbcff38c1c596c7f4fb60f";

export function Trending() {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);

      try {
        const [movieRes, animeRes] = await Promise.all([
          fetch(
            `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&page=${page}`,
          ),
          fetch(`https://api.jikan.moe/v4/top/anime?page=${page}`),
        ]);

        const movieData = await movieRes.json();
        const animeData = await animeRes.json();

        const movies = (movieData.results || []).map((m) => ({
          id: "t-m-" + m.id,
          title: m.title,
          poster: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : "/icons/no-image.png",
          rating: m.vote_average,
          year: m.release_date?.split("-")[0],
          overview: m.overview,
          type: "movie",
        }));

        const anime = (animeData?.data || []).map((a) => ({
          id: "t-a-" + a.mal_id,
          title: a.title,
          poster: a.images.jpg.image_url,
          rating: a.score,
          year: a.year,
          overview: a.synopsis,
          type: "anime",
        }));

        const combined = [...movies, ...anime];

        
        setTrending((prev) => [...prev, ...combined]);
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    fetchTrending();
  }, [page]);

  return (
    <div className="page">
      <h2>Trending Movies & Anime</h2>

      {/* GRID */}
      <div className="grid">
        {trending.map((item) => (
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
