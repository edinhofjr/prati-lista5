import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchMovies } from '../services/omdb.js'
import MovieCard from '../components/MovieCard.jsx'
import Pagination from '../components/Pagination.jsx'

export default function Search() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [results, setResults] = useState([])
  const [totalResults, setTotalResults] = useState(0)

  const [searchParams, setSearchParams] = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1', 10)
  const term = searchParams.get('q') || ''

  useEffect(() => {
    setQuery(term)
    if (!term) {
      setResults([])
      setTotalResults(0)
      return
    }
    setLoading(true)
    setError(null)
    searchMovies(term, page)
      .then((data) => {
        if (data.Error) throw new Error(data.Error)
        setResults(data.Search || [])
        setTotalResults(parseInt(data.totalResults || '0', 10))
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [term, page])

  function onSubmit(e) {
    e.preventDefault()
    const next = {}
    if (query) next.q = query
    next.page = 1
    setSearchParams(next)
  }

  function onPageChange(nextPage) {
    const params = Object.fromEntries(searchParams.entries())
    params.page = nextPage
    setSearchParams(params)
  }

  return (
    <section>
      <form onSubmit={onSubmit} className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busque por título, ex: Matrix"
          aria-label="Campo de busca de filmes"
        />
        <button type="submit" disabled={!query.trim()}>Buscar</button>
      </form>

      {loading && <div className="status">Carregando…</div>}
      {error && <div className="status error">Erro: {error}</div>}

      {!loading && !error && results.length === 0 && term && (
        <p className="muted">Nenhum resultado para “{term}”.</p>
      )}

      <ul className="grid">
        {results.map((movie) => (
          <li key={movie.imdbID}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>

      {totalResults > 10 && (
        <Pagination
          page={page}
          perPage={10}
          total={totalResults}
          onPageChange={onPageChange}
        />
      )}
    </section>
  )
}
