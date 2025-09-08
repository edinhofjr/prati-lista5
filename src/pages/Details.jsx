import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMovieById } from '../services/omdb.js'
import { useFavorites } from '../hooks/useFavorites.js'

export default function Details() {
  const { imdbID } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  useEffect(() => {
    setLoading(true)
    setError(null)
    getMovieById(imdbID)
      .then((res) => {
        if (res.Error) throw new Error(res.Error)
        setData(res)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [imdbID])

  if (loading) return <div className="status">Carregando…</div>
  if (error) return <div className="status error">Erro: {error}</div>
  if (!data) return null

  const favItem = {
    imdbID: data.imdbID,
    Title: data.Title,
    Year: data.Year,
    Poster: data.Poster
  }

  return (
    <article className="details">
      <div className="poster-wrap">
        {data.Poster && data.Poster !== 'N/A' ? (
          <img src={data.Poster} alt={`Pôster de ${data.Title}`} />
        ) : (
          <div className="no-poster">Sem pôster</div>
        )}
      </div>

      <div className="info">
        <h2>{data.Title} <span className="year">({data.Year})</span></h2>
        <p className="muted">{data.Runtime} • {data.Genre} • {data.Rated}</p>
        <p><strong>Diretor:</strong> {data.Director}</p>
        <p><strong>Elenco:</strong> {data.Actors}</p>
        <p><strong>Sinopse:</strong> {data.Plot}</p>
        <p><strong>Avaliação IMDb:</strong> {data.imdbRating} / 10</p>

        <button
          className={isFavorite(favItem.imdbID) ? 'danger' : ''}
          onClick={() => toggleFavorite(favItem)}
        >
          {isFavorite(favItem.imdbID) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        </button>
      </div>
    </article>
  )
}
