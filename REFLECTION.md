# Assignment 3 Reflection
Name: Gia Thinh Nguyen

## What Went Well
- Built the ScreenScope React + Vite app with TVmaze API integration, client-side routing, show detail pages with cast lists, and a `localStorage`-backed To Watch list.
- Refactored component styles into clean vanilla CSS in `src/index.css` using a consistent single-underscore naming convention across `Home`, `MovieDetails`, `Watchlist`, `Navbar`, `SearchBar`, and `MovieCard`.
- Verified search, empty/error/loading states, and the Refresh action resetting the query and reloading the default grid.

## Challenges and How I Solved Them
- Refresh behavior: Clicking Refresh initially kept the previous search query; I updated `handleRefresh` in `src/pages/Home.jsx` to clear `query` and re-fetch the default shows.
- Hosting & packaging: Tiiny.host locked publishing behind an upgrade prompt, so I built `dist/` and deployed the live app to Netlify (`https://amazing-pika-d71c93.netlify.app/`), while excluding `node_modules` and `dist` from the Brightspace `.zip` submission.

## What I Learned
- Managing async fetch state cleanly with `useCallback`/`useEffect` and persisting client-side state with `localStorage`.
- Maintaining readable, maintainable vanilla CSS without relying on leftover utility classes.
- Preparing Vite repositories for static hosting and clean assignment deliverables.

## What I Would Improve
- A more attractive, modern UI design, similar to Netflix.
- Integration of more robust discovery features—such as genre filters, sorting by rating or release year, and pagination or a "load more" button—moving beyond a simple, static default grid layout.

## Self-Assessment
Grade: 96 / 100

Why I chose this grade: Core functionality, API integration, routing, `localStorage` persistence, live deployment, and documentation are complete, with room for visual polish, extra watchlist features, and edge-case routing improvements given more time.