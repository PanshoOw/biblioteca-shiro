import { Link } from 'react-router'

export default function Inicio() {
  return (
    <section
      className="grid items-center gap-14 py-6
        md:grid-cols-[3fr_2fr] md:py-16"
    >
      <div>
        <p
          className="text-sm font-bold tracking-widest
            text-amber-900 uppercase"
        >
          Lecturas para Todos
        </p>

        <h1
          className="my-6 font-serif text-5xl
            leading-tight lg:text-7xl"
        >
          Cada libro,{' '}
          <em className="block text-[#772e3a]">
            una nueva historia.
          </em>
        </h1>

        <Link
          to="/catalogo"
          className="inline-block rounded-md bg-[#162e43]
            px-6 py-3 font-semibold text-white
            hover:bg-[#772e3a]"
        >
          Explorar catálogo
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="portada grid h-72 w-52 rotate-6
          place-content-center justify-self-center
          text-center font-serif text-3xl text-amber-100"
      >
        <span>✦</span>

        <span className="my-6">
          Biblioteca
          <br />
          Shiro
        </span>

        <span>✦</span>
      </div>
    </section>
  )
}