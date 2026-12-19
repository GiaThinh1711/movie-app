import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Star, Plus, Check } from "lucide-react";

function stripHtml(html) {
  if (!html) return "No summary available.";
  return html.replace(/<[^>]+>/g, "");
}

export default function MovieDetails({ watchlist, onToggleWatchlist }) {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchShowDetails() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://api.tvmaze.com/shows/${id}?embed=cast`
        );
        if (!res.ok) {
          throw new Error("Could not load show details.");
        }
        const data = await res.json();
        if (!ignore) {
          setShow(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchShowDetails();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading show details...</p>;
  }

  if (error || !show) {
    return (
      <div className="movie-details">
        <Link to="/" className="movie-details_back">
          <ArrowLeft className="movie-details_back-icon" />
          <span>Back to Explore</span>
        </Link>
        <p className="status-message error">{error || "Show not found."}</p>
      </div>
    );
  }

  const isSaved = watchlist.some((item) => item.id === show.id);
  const cast = show._embedded?.cast?.slice(0, 8) || [];
  const posterUrl =
    show.image?.original ||
    show.image?.medium ||
    "https://via.placeholder.com/260x390/18181b/a1a1aa?text=No+Poster";

  return (
    <section className="movie-details">
      <Link to="/" className="movie-details_back">
        <ArrowLeft className="movie-details_back-icon" />
        <span>Back to Explore</span>
      </Link>

      <div className="movie-details_layout">
        <img
          src={posterUrl}
          alt={show.name}
          className="movie-details_poster"
        />

        <div className="movie-details_content">
          <div className="movie-details_header">
            <h1 className="movie-details_title">{show.name}</h1>
            <span className="movie-details_rating">
              <Star className="movie-details_star" />
              {show.rating?.average ?? "N/A"}
            </span>
          </div>

          <p className="movie-details_meta">
            {show.genres?.join(" • ") || "General"}
            {show.premiered ? ` • Premiered: ${show.premiered}` : ""}
          </p>

          <p className="movie-details_summary">{stripHtml(show.summary)}</p>

          <button
            type="button"
            onClick={() => onToggleWatchlist(show)}
            className={`movie-details_btn ${isSaved ? "is-saved" : ""}`}
          >
            {isSaved ? (
              <Check className="movie-details_btn-icon" />
            ) : (
              <Plus className="movie-details_btn-icon" />
            )}
            <span>{isSaved ? "Saved in To Watch" : "Add to To Watch"}</span>
          </button>

          {cast.length > 0 && (
            <div className="cast-section">
              <h2 className="cast-section_title">Cast</h2>
              <div className="cast-grid">
                {cast.map((member) => (
                  <div
                    key={`${member.person.id}-${member.character.id}`}
                    className="cast-card"
                  >
                    <p className="cast-card_name">{member.person.name}</p>
                    <p className="cast-card_role">
                      as {member.character.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}