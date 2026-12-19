import { Search, RefreshCw } from "lucide-react";

export default function SearchBar({
  query,
  onQueryChange,
  onSearch,
  onRefresh,
  loading,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <div className="search-bar_field">
        <Search className="search-bar_icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search shows (e.g. breaking, dark, sherlock)..."
          className="search-bar_input"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="search-bar_btn search-bar_btn-primary"
      >
        Search
      </button>

      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
        className="search-bar_btn search-bar_btn-secondary"
      >
        <RefreshCw
          className={`search-bar_refresh-icon ${loading ? "is-spinning" : ""}`}
        />
        <span>Refresh</span>
      </button>
    </form>
  );
}