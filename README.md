# TMDB Netflix Clone

A React Vite application that displays movies from the OMDB (Open Movie Database) API in a Netflix-style layout.

## Features

- 🎬 Fetch movies from OMDB API
- 🔍 Search for any movie by title
- 🎯 Netflix-style responsive grid layout
- 🖼️ Beautiful movie poster display (from OMDB/IMDb)
- ✨ Hover effects with movie information and ratings
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development
- Default curated list of popular movies on load

## Prerequisites

- Node.js 16+ and npm
- OMDB API key (get it free from [omdbapi.com](http://www.omdbapi.com/apikey.aspx))

## Setup Instructions

### 1. Get Your OMDB API Key

1. Go to [omdbapi.com](http://www.omdbapi.com/apikey.aspx)
2. Enter your email
3. Select FREE tier
4. Confirm your email
5. Copy the API key provided

### 2. Configure the API Key

Open `src/App.jsx` and replace `97c73ef0` with your actual OMDB API key:

```jsx
const OMDB_API_KEY = '97c73ef0' // Replace with your actual key
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will open automatically at `http://localhost:3000` (or another port if 3000 is busy).

## Project Structure

```
preflix/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Netflix-style header
│   │   ├── Header.css
│   │   ├── MovieGrid.jsx        # Grid layout for movies
│   │   ├── MovieGrid.css
│   │   ├── SearchBar.jsx        # Movie search component
│   │   ├── SearchBar.css
│   │   ├── MovieCard.jsx        # Individual movie card
│   │   └── MovieCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## How It Works

1. **App.jsx** - Main component that:
   - Loads a curated list of popular movies on startup
   - Fetches movies from OMDB API based on search queries
   - Manages state for movies, loading, and errors

2. **SearchBar.jsx** - Search interface:
   - Allows users to search for any movie by title
   - Fetches results and displays up to 20 unique movies

3. **MovieGrid.jsx** - Displays movies in a responsive grid layout

4. **MovieCard.jsx** - Individual movie card showing:
   - Movie poster (from IMDb/Amazon CDN)
   - Title and type (Movie/Series)
   - IMDb rating (out of 10)
   - Release year
   - IMDb ID for reference

## Features Explained

### Default Movie Loading
On page load, the app displays a curated list of popular movies including:
- Inception, The Dark Knight, Interstellar
- Pulp Fiction, Forrest Gump, The Shawshank Redemption
- The Matrix, Fight Club, Gladiator, Avatar, Titanic, The Avengers

### Search Functionality
Users can search for any movie by title. The API returns:
- Up to 20 unique movies per search
- Movies sorted by relevance
- Poster images from IMDb/Amazon
- Ratings and year information

### Data Display
Each movie shows:
- **Poster**: High-quality image from Amazon/IMDb CDN
- **Title**: Full movie title with type indicator (Movie/Series)
- **Rating**: IMDb rating out of 10
- **Year**: Release year
- **IMDb ID**: Unique identifier for the movie

## OMDB API Details

OMDB (Open Movie Database) provides:
- Movie data including posters, ratings, release dates
- Both movie and series information
- Search functionality
- Limited to 1000 requests per day on free tier

Rate Limiting:
- Free: 1000 requests/day
- Paid: Higher limits available

## Image Sources

Movie posters come from OMDB/IMDb's image CDN:
```
https://m.media-amazon.com/images/M/... (OMDB poster URLs)
```

If an image is unavailable, a placeholder is displayed.

## Build for Production

```bash
npm run build
```

Output files will be in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### Images not loading?
- Check your internet connection
- Verify the OMDB API key is correct and active
- Some older movies may not have poster images available

### "No movies found" message?
- Try searching for a different title
- Check that your API key is valid
- Verify you haven't exceeded your daily request limit
- Check browser console for specific API error messages

### Movies not displaying on startup?
- Check that the OMDB API key is configured correctly in App.jsx
- Verify the API key is active (check your email confirmation)
- Check browser console for error details
- Ensure internet connection is working

### Search returns duplicate movies?
- This is normal - OMDB returns multiple matches for popular titles
- The app limits results to 20 unique movies per search to avoid clutter

## Technologies

- **React 18** - UI library
- **Vite 5** - Build tool
- **CSS3** - Styling with flexbox and grid
- **Fetch API** - HTTP requests
- **OMDB API** - Movie data source

## License

MIT

## Resources

- [OMDB API Documentation](http://www.omdbapi.com/)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [IMDb](https://www.imdb.com) - Data source
