export default function Pagination({ page, perPage, total, onPageChange }) {
  const totalPages = Math.ceil(total / perPage)

  function go(delta) {
    const next = Math.min(Math.max(1, page + delta), totalPages)
    if (next !== page) onPageChange(next)
  }

  return (
    <div className="pagination">
      <button onClick={() => go(-1)} disabled={page <= 1}>Anterior</button>
      <span>Página {page} de {totalPages}</span>
      <button onClick={() => go(1)} disabled={page >= totalPages}>Próxima</button>
    </div>
  )
}
