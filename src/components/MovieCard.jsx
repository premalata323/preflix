import { useState } from 'react'
import './MovieCard.css'

function MovieCard({ movie }) {
  const [isHovered, setIsHovered] = useState(false)
  
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster
    : 'https://via.placeholder.com/500x750?text=No+Image'
  
  const rating = movie.imdbRating && movie.imdbRating !== 'N/A' 
    ? parseFloat(movie.imdbRating).toFixed(1) 
    : 'N/A'

  const year = movie.Year || 'N/A'
  
  const title = movie.Title || 'Unknown'
  const movieType = movie.Type ? `(${movie.Type})` : ''

  return (
    <div 
      className="movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="movie-poster">
        <img 
          src={posterUrl} 
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'
          }}
        />
        <div className="movie-overlay">
          <div className="play-button">
            <span>▶</span>
          </div>
        </div>
      </div>
      
      {isHovered && (
        <div className="movie-info">
          <h3 className="movie-title">{title} <span className="movie-type">{movieType}</span></h3>
          <div className="movie-meta">
            <span className="rating">⭐ {rating}/10</span>
            <span className="release-date">{year}</span>
          </div>
          <p className="imdb-id">IMDb ID: {movie.imdbID}</p>
        </div>
      )}
    </div>
  )
}

export default MovieCard
