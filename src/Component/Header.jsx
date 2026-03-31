import "./Header.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
//import { useState } from "react";

export function Header({ dark, setDark, query, setQuery }) {
  const navigate = useNavigate();
  const handleToggleTheme = () => {
    setDark(!dark);
  };

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    navigate(`/search?q=${query}`); 
  };
  return (
    <header className="header">
      <Link to="/" className="logo">
        Monime
      </Link>

      <div className="search-box">
        <form className="search-box" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search movies or anime..."
            value={query}
            onChange={handleSearch}
          />
        </form>
      </div>
      <div className="actions">
        <Link to="/favorites">
          <img src="/icons/favorite.png" className="icon" />
        </Link>

        <button onClick={handleToggleTheme} className="toggle">
          <img
            src={dark ? "/icons/sun.png" : "/icons/moon.png"}
            alt="theme"
            className="icon"
          />
        </button>
      </div>
    </header>
  );
}
