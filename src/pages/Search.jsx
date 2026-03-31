import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MovieCard } from "../Component/MovieCard";

export function Search() {
  const [results, setResults] = useState([]);
  const [params] = useSearchParams();

  const query = params.get("q");
  const API_KEY = "bd78d6aed0dbcff38c1c596c7f4fb60f";

  useEffect(() => {
    if (!query) return;

    const fetchSearch = async () => {
      try {
        const [movieRes, animeRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`),
          fetch(`https://api.jikan.moe/v4/anime?q=${query}`),
        ]);

        const movieData = await movieRes.json();
        const animeData = await animeRes.json();

        const movies = (movieData?.results || []).map((m) => ({
          id: "m-" + m.id,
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
          id: "a-" + a.mal_id,
          title: a.title,
          poster: a.images.jpg.image_url,
          rating: a.score,
          year: a.year,
          overview: a.synopsis,
          type: "anime",
        }));

        setResults([...movies, ...anime]);
      } catch (err) {
        console.error("Search error:", err);
      }
    };

    fetchSearch();
  }, [query]);

  return (
    <div className="section">
      <h2 style={{marginLeft: "20px"}}>Search Results for "{query}"</h2>

      <div className="search-row">
        {results.map((item) => (
          <MovieCard key={item.id} movie={item} />
        ))}
      </div>
    </div>
  );
}