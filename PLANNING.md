# Project Plan

## Project Idea
ScreenScope is a React web app for discovering TV shows, searching by keyword, viewing show details and cast, and saving shows to a To Watch list. Built for students and casual viewers looking for a clean dark-mode TV tracker.

## Pages
- Home: Displays the search bar, Refresh button, loading/error states, and a responsive grid of default or searched TV shows.
- Details: Shows a selected show's poster, rating, genres, summary, cast list, and a To Watch toggle button.
- Watchlist (To Watch): Lists saved shows from `localStorage` with quick removal or a link back to Home.

## Components
- Navbar: Brand logo, navigation links (Explore, To Watch), and active route styling.
- SearchBar: Keyword input, submit button, and Refresh button that resets the query and reloads default shows.
- MovieCard: Poster, rating, genres, title link, and Add/Saved To Watch button.

## Wireframes
![Wireframe of the home page, movie details, and watch list](img/sketch.png)

## Notes
- Data comes from the public TVmaze API (`https://api.tvmaze.com/shows` and `/search/shows`).
- Styled with vanilla CSS in `src/index.css` using single-underscore class names.
- Deployed at `https://amazing-pika-d71c93.netlify.app/`.