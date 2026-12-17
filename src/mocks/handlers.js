import { http, HttpResponse } from 'msw/http'
import { libros } from './libros.js'
import { prestamos, usuarios } from './prestamos.js'
import { urlApi } from '../utils/urlApi.js'

// Calcular disponibilidad y lectores actuales
function agregarDisponibilidad(libro) {
  const activos = prestamos.filter(
    (prestamo) =>
      prestamo.libroId === libro.id &&
      prestamo.fechaDevolucion === null
  )

  const lectores = activos.map(
    (prestamo) =>
      usuarios.find(
        (usuario) => usuario.id === prestamo.usuarioId
      ).nombre
  )

  return {
    ...libro,
    prestadas: activos.length,
    disponibles: libro.copias - activos.length,
    lectores
  }
}

// Endpoints de la API REST
export const handlers = [
  http.get(urlApi('api/libros'), () => {
    return HttpResponse.json(
      libros.map(agregarDisponibilidad)
    )
  })
]