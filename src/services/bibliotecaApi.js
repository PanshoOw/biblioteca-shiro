import {
  createApi,
  fetchBaseQuery
} from '@reduxjs/toolkit/query/react'

import { urlApi } from '../utils/urlApi.js'

// Validar la estructura de cada libro recibido
function esLibro(libro) {
  return libro?.id != null &&
    typeof libro.titulo === 'string' &&
    typeof libro.autor === 'string' &&
    typeof libro.genero === 'string' &&
    typeof libro.isbn === 'string' &&
    Number.isInteger(libro.prestadas) &&
    Number.isInteger(libro.disponibles) &&
    Array.isArray(libro.lectores) &&
    libro.lectores.every(
      (nombre) => typeof nombre === 'string'
    )
}

// Configuración del servicio REST
export const bibliotecaApi = createApi({
  reducerPath: 'bibliotecaApi',

  baseQuery: fetchBaseQuery({
    baseUrl: urlApi('api/'),
    timeout: 10000
  }),

  refetchOnMountOrArgChange: 60,

  endpoints: (builder) => ({
    obtenerLibros: builder.query({
      query: () => ({
        url: 'libros',

        validateStatus: (respuesta, datos) =>
          respuesta.ok &&
          Array.isArray(datos) &&
          datos.every(esLibro)
      })
    })
  })
})

export const { useObtenerLibrosQuery } = bibliotecaApi