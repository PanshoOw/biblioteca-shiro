export default function LibroTarjeta({ libro }) {
  return (
    <li
      className="flex flex-col border-l-4
        border-[#772e3a] bg-white p-6 shadow-sm"
    >
      <p className="text-sm font-semibold text-amber-900">
        {libro.genero}
      </p>

      <h2 className="my-2 font-serif text-2xl">
        {libro.titulo}
      </h2>

      <p>{libro.autor}</p>

      <p className="mt-1 mb-5 text-sm text-slate-600">
        ISBN {libro.isbn}
      </p>

      <div
        className="mt-auto border-t
          border-slate-200 pt-4 text-sm"
      >
        <div
          className="flex flex-wrap justify-between
            gap-2 font-semibold"
        >
          <span
            className={
              libro.disponibles
                ? 'text-emerald-800'
                : 'text-red-800'
            }
          >
            Disponibles {libro.disponibles}
          </span>

          <span>
            Prestadas {libro.prestadas}
          </span>
        </div>

        <p className="mt-2">
          {libro.lectores.length
            ? `En préstamo a ${libro.lectores.join(', ')}`
            : 'Sin préstamos activos'}
        </p>
      </div>
    </li>
  )
}