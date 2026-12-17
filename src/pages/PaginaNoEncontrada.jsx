import { Link } from 'react-router'

export default function PaginaNoEncontrada() {
  return (
    <section>
      <p className="text-sm font-semibold text-[#772e3a]">
        Error 404
      </p>

      <h1 className="my-4 font-serif text-4xl">
        Página no encontrada
      </h1>

      <p>
        La dirección solicitada no corresponde a una página de la biblioteca.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded-md
          bg-[#162e43] px-5 py-3 font-semibold
          text-white hover:bg-[#772e3a]"
      >
        Volver al inicio
      </Link>
    </section>
  )
}