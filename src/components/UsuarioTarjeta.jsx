import PrestamoTarjeta from './PrestamoTarjeta.jsx'

export default function UsuarioTarjeta({ usuario }) {
  const activos = usuario.prestamos.filter(
    (prestamo) => prestamo.fechaDevolucion === null
  ).length

  return (
    <li
      className="border-t-4 border-[#772e3a]
        bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5">
        <h2 className="font-serif text-2xl">
          {usuario.nombre}
        </h2>

        <p className="mt-2 text-sm text-slate-700">
          Préstamos activos: {activos}
        </p>
      </div>

      {usuario.prestamos.length === 0
        ? (
          <p className="text-sm text-slate-600">
            Sin préstamos registrados.
          </p>
        )
        : (
          <ul className="space-y-4">
            {usuario.prestamos.map((prestamo) => (
              <PrestamoTarjeta
                key={prestamo.id}
                prestamo={prestamo}
              />
            ))}
          </ul>
        )}
    </li>
  )
}