import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.js'

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const isFav = isFavorite(movie.imdbID)

  return (
    <div className="card">
      <div className="poster">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={`Pôster de ${movie.Title}`} />
        ) : (
          <div className="no-poster">Sem pôster</div>
        )}
      </div>

      <div className="card-body">
        <h3 className="title">{movie.Title}</h3>
        <p className="muted">{movie.Year}</p>

        <div className="actions">
          <Link to={`/detalhes/${movie.imdbID}`}>Ver detalhes</Link>
          <button className={isFav ? 'danger' : ''} onClick={() => toggleFavorite(movie)}>
            {isFav ? 'Remover' : 'Favoritar'}
          </button>
        </div>
      </div>
    </div>
  )
}
