const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com/'

async function request(params) {
  const url = new URL(BASE_URL)
  url.search = new URLSearchParams({ apikey: API_KEY, ...params }).toString()

  const res = await fetch(url.toString())
  const data = await res.json()
  return data
}

export async function searchMovies(query, page = 1) {
  return request({ s: query, page })
}

export async function getMovieById(imdbID) {
  return request({ i: imdbID, plot: 'full' })
}
