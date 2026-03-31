import { useEffect, useState } from "react";
import "./Homepage.css";
import { MovieCard } from "../../Component/MovieCard";
import { useNavigate } from "react-router-dom";

export function Homepage() {
  const [trending, setTrending] = useState([]);
  const [movies, setMovies] = useState([]);
  const [anime, setAnime] = useState([]);
  const [action, setAction] = useState([]);
  const [horror, setHorror] = useState([]);
  const [romance, setRomance] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTrending();
    fetchMovies();

    fetchByGenre(28, setAction, "act-");
    fetchByGenre(27, setHorror, "hor-");
    fetchByGenre(10749, setRomance, "rom-");
  }, []);

  const API_KEY = "bd78d6aed0dbcff38c1c596c7f4fb60f";

  const fetchTrending = async () => {
    try {
      const [movieRes, animeRes] = await Promise.all([
        fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`,
        ),
        fetch("https://api.jikan.moe/v4/top/anime"),
      ]);
      if (!movieRes.ok || !animeRes.ok) {
        console.error("Trending HTTP error");
        return;
      }
      const movieData = await movieRes.json();
      const animeData = await animeRes.json();

      const movies = movieData.results.slice(0, 5).map((m) => ({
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

      
      const animeList = (animeData?.data || []).slice(0, 9).map((a) => ({
        id: "a-" + a.mal_id,
        title: a.title,
        poster: a.images.jpg.image_url,
        rating: a.score,
        year: a.year,
        overview: a.synopsis,
        type: "anime",
      }));

        setAnime(animeList);

      //  Combination of both anime and movie display
      const combined = [...movies, ...animeList]
        .sort(() => Math.random() - 0.5)
        .slice(0, 9);

      setTrending(combined);
    } catch (error) {
      console.error("Trending error:", error);
    }
  };
  //get movies
  const fetchMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`,
      );
      const data = await res.json();

      setMovies(
        data.results.slice(0, 9).map((m) => ({
          id: "m-" + m.id,
          title: m.title,
          poster: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : "/icons/no-image.png",
          rating: m.vote_average,
          year: m.release_date?.split("-")[0],
          overview: m.overview,
          type: "movie",
        })),
      );
    } catch (err) {
      console.error("Movies error:", err);
    }
  };
  

  // get action,horror and romantic
  const fetchByGenre = async (genreId, setState, prefix) => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`,
      );
      const data = await res.json();

      setState(
        data.results.slice(0, 9).map((m) => ({
          id: prefix + m.id,
          title: m.title,
          poster: m.poster_path
            ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
            : "/icons/no-image.png",
          rating: m.vote_average,
          year: m.release_date?.split("-")[0],
          overview: m.overview,
          type: "movie",
        })),
      );
    } catch (err) {
      console.error("Genre error:", err);
    }
  };

  return (
    <div className="homepage">
      <title>Monime</title>
      <h1 className="hhead">Movie and Anime Finder</h1>
      {/* trending */}
      <section className="section">
        <h2>Trending</h2>

        <div className="row">
          {trending.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>

        <button className="more-btn" onClick={() => navigate("/trending")}>
          More Trending
        </button>
      </section>
      {/* movies */}
      <section className="section">
        <h2>Movies</h2>

        <div className="row">
          {movies.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>

        <button className="more-btn" onClick={() => navigate("/movies")}>
          More Movies
        </button>
      </section>
      {/* anime */}
      <section className="section">
        <h2>Anime</h2>

        <div className="row">
          {anime.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>

        <button className="more-btn" onClick={() => navigate("/anime")}>
          More Anime
        </button>
      </section>
      {/* action */}
      <section className="section">
        <h2>Action</h2>

        <div className="row">
          {action.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
        <button className="more-btn" onClick={() => navigate("/action")}>
          More Action
        </button>
      </section>
      {/* horror */}
      <section className="section">
        <h2>Horror</h2>

        <div className="row">
          {horror.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
        <button className="more-btn" onClick={() => navigate("/horror")}>
          More Horror
        </button>
      </section>
      {/* romance */}
      <section className="section">
        <h2>Romance</h2>

        <div className="row">
          {romance.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
        <button className="more-btn" onClick={() => navigate("/romance")}>
          More Romantic
        </button>
      </section>
    </div>
  );
}
