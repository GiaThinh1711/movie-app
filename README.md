# ScreenScope (Movie Explorer App)
A React web application for browsing TV shows, searching titles, viewing show details and cast lists, and managing a personal **To Watch** list. Built for **MULT-213 Assignment 3** (Interactive Design and Technology).

## Live Site
https://amazing-pika-d71c93.netlify.app/

## Features
- **Discover & Browse Shows:** Loads an initial grid of popular TV shows from TVmaze on the home page.
- **Search & Reset:** Search shows by keyword and click **Refresh** to clear the search query and reload the default list.
- **Show Details & Cast:** Open any show card to view its poster, rating, genres, summary, and cast members.
- **To Watch List:** Add or remove shows from a persistent watchlist across page reloads.
- **Client-Side Routing:** Navigate smoothly between Explore, Show Details, and To Watch views.

## Built With
- React and Vite (JavaScript `.jsx`)
- React Router
- `lucide-react` (UI icons)
- Custom vanilla CSS (`src/index.css`)
- [TVmaze API](https://api.tvmaze.com/) (`https://api.tvmaze.com/shows` and `/search/shows`)

## Running the Project
1. Run `npm install`
2. Run `npm run dev`
3. Open the local Vite URL shown in the terminal (typically `http://localhost:5173`)
4. Run `npm run build` to generate a production bundle in `dist/`

## Repository
https://github.com/GiaThinh1711/movie-app