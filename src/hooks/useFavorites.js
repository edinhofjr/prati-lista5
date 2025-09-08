import { useEffect, useState } from 'react'

const KEY = 'favorites:v1'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favorites))
  }, [favorites])

  function isFavorite(id) {
    return favorites.some((m) => m.imdbID === id)
  }

  function toggleFavorite(movie) {
    setFavorites((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) {
        return prev.filter((m) => m.imdbID !== movie.imdbID)
      }
      return [...prev, movie]
    })
  }

  function clearFavorites() {
    setFavorites([])
  }

  return { favorites, isFavorite, toggleFavorite, clearFavorites }
}
