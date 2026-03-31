import "./Footer.css";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">

     
      <div className="footer-logo">
        <Link to="/">Monime</Link>
      </div>

      
      <ul className="footer-links">
        <li><Link to="/trending">Trending</Link></li>
        <li><Link to="/movies">Movies</Link></li>
        <li><Link to="/action">Action</Link></li>
        <li><Link to="/anime">Anime</Link></li>
        <li><Link to="/horror">Horror</Link></li>
        <li><Link to="/romance">Romantic</Link></li>
      </ul>

     
      <p className="footer-copy">
        © {new Date().getFullYear()} Monime/Micolexy. All rights reserved.
      </p>

       {/* credit to tmdb */}
      <div className="tmdb-credit">
        <img src="/icons/tmdb-logo.svg" alt="TMDB" />
        <p>Powered by TMDB</p>
      </div>

    </footer>
  );
}