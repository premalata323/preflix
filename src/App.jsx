import { useState, useEffect } from 'react'
import './App.css'
import MovieGrid from './components/MovieGrid'
import Header from './components/Header'
import SearchBar from './components/SearchBar'

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('action')

  const OMDB_API_KEY = '97c73ef0'
  const OMDB_BASE_URL = 'https://www.omdbapi.com'

  // List of popular movie titles to fetch on load
  const popularMovies = [
    'Inception', 'The Dark Knight', 'Interstellar', 'Pulp Fiction',
    'Forrest Gump', 'The Shawshank Redemption', 'The Matrix', 'Fight Club',
    'Gladiator', 'Avatar', 'Titanic', 'The Avengers'
  ]

  const fetchMovies = async (query = searchQuery) => {
    try {
      setLoading(true)
      setError(null)
      
      // Use search query or fetch popular movies
      let moviesToFetch = [query]
      
      if (query === 'action' || query === '') {
        moviesToFetch = popularMovies
      }

      const fetchPromises = moviesToFetch.map(movieTitle =>
        fetch(`${OMDB_BASE_URL}/?s=${encodeURIComponent(movieTitle)}&apikey=${OMDB_API_KEY}`)
          .then(response => {
            if (!response.ok) {
              throw new Error(`API Error: ${response.status}`)
            }
            return response.json()
          })
      )

      const allResponses = await Promise.all(fetchPromises)
      
      const allMovies = []
      allResponses.forEach(response => {
        if (response.Response === 'True' && response.Search) {
          allMovies.push(...response.Search)
        }
      })

      // Remove duplicates and limit to 20 results
      const uniqueMovies = Array.from(
        new Map(allMovies.map(movie => [movie.imdbID, movie])).values()
      ).slice(0, 20)

      if (uniqueMovies.length === 0) {
        setError('No movies found. Try a different search term.')
        setMovies([])
      } else {
        setMovies(uniqueMovies)
        setError(null)
      }
    } catch (err) {
      console.error('Error fetching movies:', err)
      setError(`Failed to fetch movies: ${err.message}`)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  // Load popular movies on component mount
  useEffect(() => {
    fetchMovies('action')
  }, [])

  const handleSearch = (query) => {
    setSearchQuery(query)
    fetchMovies(query)
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <SearchBar onSearch={handleSearch} />
        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
          </div>
        )}
        {loading && <div className="loading">Loading movies...</div>}
        {!loading && movies.length > 0 && <MovieGrid movies={movies} />}
        {!loading && movies.length === 0 && !error && (
          <div className="no-movies">No movies found</div>
        )}
      </main>
    </div>
  )
}

export default App
