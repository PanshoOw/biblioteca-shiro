import {
  formatearFecha,
  obtenerEstadoPrestamo
} from '../utils/prestamos.js'

const coloresEstado = {
  Vigente: 'bg-amber-100 text-amber-900',
  Vencido: 'bg-red-100 text-red-800',
  Devuelto: 'bg-emerald-100 text-emerald-800'
}

export default function PrestamoTarjeta({ prestamo }) {
  const {
    libro,
    fechaPrestamo,
    fechaLimite,
    fechaDevolucion
  } = prestamo

  const estado = obtenerEstadoPrestamo(prestamo)

  return (
    <li className="rounded-md border border-slate-200 p-4">
      <div
        className="flex flex-wrap items-start
          justify-between gap-2"
      >
        <h3 className="font-serif text-xl font-semibold">
          {libro.titulo}
        </h3>

        <span
          className={`rounded-full px-3 py-1 text-xs
            font-semibold ${coloresEstado[estado]}`}
        >
          {estado}
        </span>
      </div>

      <p className="mt-1 text-sm">
        {libro.autor}
      </p>

      <p className="mt-1 text-xs text-slate-600">
        ISBN {libro.isbn}
      </p>

      <dl
        className="mt-4 space-y-2 border-t
          border-slate-200 pt-3 text-sm"
      >
        <div className="flex flex-wrap justify-between gap-1">
          <dt>Fecha de préstamo</dt>

          <dd className="font-medium">
            <time dateTime={fechaPrestamo}>
              {formatearFecha(fechaPrestamo)}
            </time>
          </dd>
        </div>

        <div className="flex flex-wrap justify-between gap-1">
          <dt>Fecha límite</dt>

          <dd className="font-medium">
            <time dateTime={fechaLimite}>
              {formatearFecha(fechaLimite)}
            </time>
          </dd>
        </div>

        <div className="flex flex-wrap justify-between gap-1">
          <dt>Fecha de devolución</dt>

          <dd className="font-medium">
            {fechaDevolucion
              ? (
                <time dateTime={fechaDevolucion}>
                  {formatearFecha(fechaDevolucion)}
                </time>
              )
              : 'Pendiente'}
          </dd>
        </div>
      </dl>
    </li>
  )
}