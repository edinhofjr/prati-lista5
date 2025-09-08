import { Routes, Route, NavLink } from 'react-router-dom'
import Search from './pages/Search.jsx'
import Details from './pages/Details.jsx'
import Favorites from './pages/Favorites.jsx'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>🎬 Filmes</h1>
        <nav className="nav">
          <NavLink to="/" end>Busca</NavLink>
          <NavLink to="/favoritos">Favoritos</NavLink>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/detalhes/:imdbID" element={<Details />} />
          <Route path="/favoritos" element={<Favorites />} />
        </Routes>
      </main>

      <footer className="footer">
        <small>Feito com React + OMDb API</small>
      </footer>
    </div>
  )
}
