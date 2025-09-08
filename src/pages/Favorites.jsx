import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.js'
import MovieCard from '../components/MovieCard.jsx'

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites()

  return (
    <section>
      <div className="fav-header">
        <h2>Favoritos</h2>
        {favorites.length > 0 && (
          <button className="danger" onClick={clearFavorites}>Limpar Favoritos</button>
        )}
      </div>

      {favorites.length === 0 ? (
        <p className="muted">
          Sua lista está vazia. <Link to="/">Busque filmes</Link> e adicione aqui.
        </p>
      ) : (
        <ul className="grid">
          {favorites.map((movie) => (
            <li key={movie.imdbID}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
