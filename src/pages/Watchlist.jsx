import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";

export default function Watchlist({ watchlist, onToggleWatchlist }) {
  return (
    <section className="watchlist-page">
      <h1 className="watchlist-page_title">My To Watch List</h1>

      {watchlist.length === 0 ? (
        <div className="watchlist-empty">
          <span>Your list is empty. Go to </span>
          <Link to="/" className="watchlist-empty_link">
            Explore
          </Link>
          <span> to add shows.</span>
        </div>
      ) : (
        <div className="movie-grid">
          {watchlist.map((show) => (
            <MovieCard
              key={show.id}
              show={show}
              isSaved={true}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
    </section>
  );
}