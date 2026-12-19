import { useState, useEffect, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";

export default function Home({ watchlist, onToggleWatchlist }) {
  const [shows, setShows] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchShows = useCallback(async (searchTerm = "") => {
    setLoading(true);
    setError("");
    try {
      const trimmed = searchTerm.trim();
      const url = trimmed
        ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`
        : "https://api.tvmaze.com/shows";

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch data from API");
      const data = await res.json();

      const normalized = trimmed
        ? data.map((entry) => entry.show)
        : data.slice(0, 24);
      setShows(normalized);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShows("");
  }, [fetchShows]);

  const handleRefresh = () => {
    setQuery("");
    fetchShows("");
  };

  return (
    <section className="home-page">
      <h1 className="home-page_title">Discover Shows</h1>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onSearch={fetchShows}
        onRefresh={handleRefresh}
        loading={loading}
      />

      {error && <p className="status-message error">{error}</p>}
      {loading && <p className="status-message">Loading shows...</p>}

      {!loading && !error && shows.length === 0 && (
        <p className="status-message">No shows found for "{query}".</p>
      )}

      <div className="movie-grid">
        {shows.map((show) => (
          <MovieCard
            key={show.id}
            show={show}
            isSaved={watchlist.some((item) => item.id === show.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  );
}