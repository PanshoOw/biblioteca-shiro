import { useDispatch, useSelector } from 'react-redux'
import { cambiarGenero } from '../store/filtrosSlice.js'
import { useObtenerLibrosQuery } from '../services/bibliotecaApi.js'
import { filtrarLibros } from '../utils/filtrarLibros.js'
import LibroTarjeta from '../components/LibroTarjeta.jsx'

const mensajes = {
  FETCH_ERROR: 'No se pudo conectar con el servidor.',
  TIMEOUT_ERROR: 'El servidor tardó demasiado en responder.',
  PARSING_ERROR: 'El servidor devolvió una respuesta JSON inválida.'
}

export default function Catalogo() {
  const dispatch = useDispatch()

  const genero = useSelector(
    (estado) => estado.filtros.genero
  )

  const {
    data: libros = [],
    isLoading,
    error,
    refetch
  } = useObtenerLibrosQuery()

  // Estado de carga
  if (isLoading) {
    return (
      <output className="block">
        Cargando catálogo…
      </output>
    )
  }

  // Manejo de errores
  if (error) {
    return (
      <div role="alert">
        <p>
          {mensajes[error.status] ??
            'No se pudo cargar el catálogo.'}
        </p>

        <button
          type="button"
          className="mt-3 underline"
          onClick={() => refetch()}
        >
          Reintentar
        </button>
      </div>
    )
  }

  // Obtener géneros únicos y ordenados
  const generos = [
    ...new Set(libros.map((libro) => libro.genero))
  ].sort((a, b) => a.localeCompare(b, 'es-CL'))

  const visibles = filtrarLibros(libros, genero)

  return (
    <>
      <h1 className="mb-6 font-serif text-4xl">
        Catálogo de libros
      </h1>

      <label
        htmlFor="genero"
        className="block font-semibold"
      >
        Género literario
      </label>

      <select
        id="genero"
        className="mt-2 w-full rounded-md border
          bg-white p-3 sm:w-64"
        value={genero}
        onChange={(evento) =>
          dispatch(cambiarGenero(evento.target.value))
        }
      >
        <option value="">Todos los géneros</option>

        {generos.map((nombre) => (
          <option key={nombre} value={nombre}>
            {nombre}
          </option>
        ))}
      </select>

      {visibles.length === 0 && (
        <output className="mt-6 block">
          No hay libros para mostrar.
        </output>
      )}

      <ul
        className="mt-8 grid gap-5
          sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibles.map((libro) => (
          <LibroTarjeta
            key={libro.id}
            libro={libro}
          />
        ))}
      </ul>
    </>
  )
}