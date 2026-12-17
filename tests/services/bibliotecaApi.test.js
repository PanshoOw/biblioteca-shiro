import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import { http, HttpResponse } from 'msw/http'
import { server } from '../helpers/servidor.js'
import { crearStore } from '../../src/store/store.js'
import { bibliotecaApi } from '../../src/services/bibliotecaApi.js'

const endpoint = 'http://localhost/api/libros'

const libro = {
  id: 1,
  titulo: 'La casa de los espíritus',
  autor: 'Isabel Allende',
  genero: 'Novela',
  isbn: '9789871138906',
  prestadas: 2,
  disponibles: 3,
  lectores: ['Camila Soto', 'Martín Rojas']
}

let store

beforeEach(() => {
  store = crearStore()
})

afterEach(() => {
  store.dispatch(
    bibliotecaApi.util.resetApiState()
  )
})

function consultar() {
  return store.dispatch(
    bibliotecaApi.endpoints.obtenerLibros.initiate()
  ).unwrap()
}

describe('bibliotecaApi', () => {
  test('obtiene los seis libros y su disponibilidad desde REST', async () => {
    const libros = await consultar()

    expect(libros).toHaveLength(6)
    expect(libros[0]).toMatchObject(libro)

    for (const item of libros) {
      expect(
        item.disponibles + item.prestadas
      ).toBe(item.copias)

      expect(item.lectores).toHaveLength(
        item.prestadas
      )
    }

    expect(
      libros.find((item) => item.id === 3).disponibles
    ).toBe(0)

    expect(
      libros.find((item) => item.id === 4).prestadas
    ).toBe(0)
  })

  test('reutiliza los datos almacenados en caché', async () => {
    const responder = jest.fn(
      () => HttpResponse.json([])
    )

    server.use(http.get(endpoint, responder))

    await consultar()
    await consultar()

    expect(responder).toHaveBeenCalledTimes(1)
  })

  test('detecta errores HTTP', async () => {
    server.use(
      http.get(endpoint, () => HttpResponse.json(
        { mensaje: 'Servicio no disponible' },
        { status: 503 }
      ))
    )

    await expect(consultar()).rejects.toMatchObject({
      status: 503
    })
  })

  test('detecta errores de conexión', async () => {
    server.use(
      http.get(endpoint, () => HttpResponse.error())
    )

    await expect(consultar()).rejects.toMatchObject({
      status: 'FETCH_ERROR'
    })
  })

  test('detecta una respuesta JSON inválida', async () => {
    server.use(
      http.get(endpoint, () =>
        HttpResponse.text('{json-invalido')
      )
    )

    await expect(consultar()).rejects.toMatchObject({
      status: 'PARSING_ERROR'
    })
  })

  test('rechaza una respuesta que no contiene un arreglo', async () => {
    server.use(
      http.get(endpoint, () =>
        HttpResponse.json({ libros: [] })
      )
    )

    await expect(consultar()).rejects.toMatchObject({
      status: 200
    })
  })

  test.each([
    ['identificador', { id: null }],
    ['título', { titulo: 7 }],
    ['autor', { autor: null }],
    ['género', { genero: null }],
    ['ISBN', { isbn: 123 }],
    ['prestadas', { prestadas: '2' }],
    ['disponibles', { disponibles: '3' }],
    ['lectores', { lectores: null }],
    ['nombre de lector', { lectores: [1] }]
  ])('rechaza un registro con %s incorrecto', async (_, cambios) => {
    server.use(
      http.get(endpoint, () => HttpResponse.json([
        { ...libro, ...cambios }
      ]))
    )

    await expect(consultar()).rejects.toMatchObject({
      status: 200
    })
  })
})