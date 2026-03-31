import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./Component/Header";
import { Footer } from "./Component/Footer";
import { Homepage } from "./pages/homepage/Homepage";
import { Favorites } from "./pages/favorite/Favorites";
import "./App.css";
import { Trending } from "./pages/data/Trending";
import { Movie } from "./pages/data/Movie";
import { Anime } from "./pages/data/Anime";
import { Action } from "./pages/data/Action";
import { Horror } from "./pages/data/Horror";
import { Romantic } from "./pages/data/Romantic";
import { Details } from "./pages/Details/Details";
import { Search } from "./pages/Search";

function App() {
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");

  // Apply dark mode to body
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="app">
      <BrowserRouter>
        <Header
          query={query}
          setQuery={setQuery}
          dark={dark}
          setDark={setDark}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Homepage query={query} />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/movies" element={<Movie />} />
            <Route path="/anime" element={<Anime />} />
            <Route path="/action" element={<Action />} />
            <Route path="/horror" element={<Horror />} />
            <Route path="/romance" element={<Romantic />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
