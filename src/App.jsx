import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';

const STORAGE_KEY = 'movie_app_watchlist';

export default function App() {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (show) => {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === show.id);
      if (exists) {
        return prev.filter((item) => item.id !== show.id);
      }
      return [...prev, show];
    });
  };

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <Navbar watchlistCount={watchlist.length} />
        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  watchlist={watchlist}
                  onToggleWatchlist={toggleWatchlist}
                />
              }
            />
            <Route
              path="/show/:id"
              element={
                <MovieDetails
                  watchlist={watchlist}
                  onToggleWatchlist={toggleWatchlist}
                />
              }
            />
            <Route
              path="/watchlist"
              element={
                <Watchlist
                  watchlist={watchlist}
                  onToggleWatchlist={toggleWatchlist}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}