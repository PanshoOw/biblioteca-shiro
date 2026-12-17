import { useQuery } from '@apollo/client/react'
import { OBTENER_USUARIOS } from '../graphql/consultas.js'
import UsuarioTarjeta from '../components/UsuarioTarjeta.jsx'

export default function Usuarios() {
  const {
    data,
    loading,
    error,
    refetch
  } = useQuery(OBTENER_USUARIOS, {
    fetchPolicy: 'cache-and-network'
  })

  function reintentar() {
    // Apollo Client actualiza el estado de error de la consulta
    refetch().catch(() => undefined)
  }

  if (loading && !data) {
    return (
      <output className="block">
        Cargando usuarios…
      </output>
    )
  }

  if (error) {
    return (
      <div role="alert">
        <p>
          No se pudieron cargar los usuarios y sus préstamos.
        </p>

        <button
          type="button"
          onClick={reintentar}
          className="mt-3 underline"
        >
          Reintentar
        </button>
      </div>
    )
  }

  const usuarios = data?.usuarios ?? []

  return (
    <>
      <h1 className="mb-2 font-serif text-4xl">
        Usuarios y préstamos
      </h1>

      <p className="mb-8 text-slate-700">
        Consulta los lectores de la biblioteca y sus libros prestados.
      </p>

      {usuarios.length === 0 && (
        <output className="block">
          No hay usuarios registrados.
        </output>
      )}

      <ul className="grid items-start gap-6 lg:grid-cols-2">
        {usuarios.map((usuario) => (
          <UsuarioTarjeta
            key={usuario.id}
            usuario={usuario}
          />
        ))}
      </ul>
    </>
  )
}