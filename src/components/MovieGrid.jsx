import MovieCard from './MovieCard'
import './MovieGrid.css'

function MovieGrid({ movies }) {
  return (
    <div className="movie-grid-container">
      <h2 className="section-title">Available Movies</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieGrid
