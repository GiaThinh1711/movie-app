import { Link } from "react-router-dom";
import { Star, Plus, Check } from "lucide-react";

export default function MovieCard({ show, isSaved, onToggleWatchlist }) {
  const rating = show.rating?.average ?? "N/A";
  const imageUrl =
    show.image?.medium ||
    "https://via.placeholder.com/210x295/18181b/a1a1aa?text=No+Poster";
  const genresText = show.genres?.slice(0, 2).join(", ") || "General";

  return (
    <article className="movie-card">
      <Link to={`/show/${show.id}`} className="movie-card_poster-link">
        <img
          src={imageUrl}
          alt={show.name}
          className="movie-card_poster"
        />
      </Link>

      <div className="movie-card_body">
        <div className="movie-card_info">
          <div className="movie-card_meta">
            <span className="movie-card_rating">
              <Star className="movie-card_star" />
              {rating}
            </span>
            <span className="movie-card_genres">{genresText}</span>
          </div>

          <Link to={`/show/${show.id}`} className="movie-card_title">
            {show.name}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => onToggleWatchlist(show)}
          className={`movie-card_btn ${isSaved ? "is-saved" : ""}`}
        >
          {isSaved ? (
            <Check className="movie-card_btn-icon" />
          ) : (
            <Plus className="movie-card_btn-icon" />
          )}
          <span>{isSaved ? "In To Watch" : "Add to To Watch"}</span>
        </button>
      </div>
    </article>
  );
}