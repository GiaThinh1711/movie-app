import { Link, NavLink } from "react-router-dom";
import { Film, Bookmark } from "lucide-react";

export default function Navbar({ watchlistCount }) {
  const linkClass = ({ isActive }) =>
    isActive ? "navbar_link active" : "navbar_link";

  return (
    <header className="navbar">
      <div className="navbar_inner">
        <Link to="/" className="navbar_logo">
          <Film className="navbar_logo-icon" />
          <span>ScreenScope</span>
        </Link>

        <nav className="navbar_links">
          <NavLink to="/" end className={linkClass}>
            Explore
          </NavLink>
          <NavLink to="/watchlist" className={linkClass}>
            <Bookmark className="navbar_link-icon" />
            <span>To Watch ({watchlistCount})</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}