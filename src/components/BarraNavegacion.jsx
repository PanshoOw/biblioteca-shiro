import { Link, NavLink } from 'react-router'

export default function BarraNavegacion() {
  return (
    <header className="border-b border-amber-900/20">
      <div
        className="mx-auto flex max-w-6xl flex-wrap
          items-center justify-between gap-4 px-6 py-5"
      >
        <Link
          to="/"
          className="font-serif text-2xl font-bold"
        >
          Biblioteca Shiro
        </Link>

        <nav
          aria-label="Principal"
          className="flex flex-wrap gap-x-6 gap-y-2
            font-medium underline-offset-8"
        >
          <NavLink
            to="/"
            end
            className="aria-[current=page]:underline"
          >
            Inicio
          </NavLink>

          <NavLink
            to="/catalogo"
            className="aria-[current=page]:underline"
          >
            Catálogo
          </NavLink>

          <NavLink
            to="/usuarios"
            className="aria-[current=page]:underline"
          >
            Usuarios
          </NavLink>
        </nav>
      </div>
    </header>
  )
}