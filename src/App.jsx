import { Route, Routes } from 'react-router'
import BarraNavegacion from './components/BarraNavegacion.jsx'
import Inicio from './pages/Inicio.jsx'
import Catalogo from './pages/Catalogo.jsx'
import Usuarios from './pages/Usuarios.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'

export default function App() {
  return (
    <>
      <BarraNavegacion />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <Routes>
          <Route path="/" element={<Inicio />} />

          <Route
            path="/catalogo"
            element={<Catalogo />}
          />

          <Route
            path="/usuarios"
            element={<Usuarios />}
          />

          <Route
            path="*"
            element={<PaginaNoEncontrada />}
          />
        </Routes>
      </main>
    </>
  )
}