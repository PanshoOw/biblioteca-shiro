import {
  afterEach,
  beforeEach,
  describe,
  expect,
  test
} from '@jest/globals'

import { gql } from '@apollo/client'
import '../helpers/servidor.js'
import { crearApolloClient } from '../../src/graphql/apolloClient.js'
import { OBTENER_USUARIOS } from '../../src/graphql/consultas.js'

let cliente

beforeEach(() => {
  cliente = crearApolloClient()
})

afterEach(() => {
  cliente.stop()
})

describe('Integración GraphQL', () => {
  test('obtiene los cuatro usuarios y sus cinco préstamos', async () => {
    const { data } = await cliente.query({
      query: OBTENER_USUARIOS
    })

    expect(data.usuarios).toHaveLength(4)

    const prestamos = data.usuarios.flatMap(
      (usuario) => usuario.prestamos
    )

    expect(prestamos).toHaveLength(5)

    expect(
      prestamos.filter(
        (item) => item.fechaDevolucion === null
      )
    ).toHaveLength(4)

    expect(
      data.usuarios.find(
        (usuario) => usuario.nombre === 'Tomás Vera'
      ).prestamos
    ).toEqual([])

    expect(prestamos[0].libro).toMatchObject({
      titulo: 'La casa de los espíritus',
      autor: 'Isabel Allende',
      isbn: '9789871138906'
    })
  })

  test('acepta consultas que solicitan únicamente determinados campos', async () => {
    const respuesta = await fetch('http://localhost/graphql', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        query: '{ usuarios { nombre } }'
      })
    })

    const { data } = await respuesta.json()

    expect(respuesta.status).toBe(200)

    expect(data.usuarios[0]).toEqual({
      nombre: 'Camila Soto'
    })
  })

  test('rechaza campos que no pertenecen al esquema GraphQL', async () => {
    const consulta = gql`
      query ConsultaInvalida {
        usuarios {
          campoInexistente
        }
      }
    `

    await expect(cliente.query({
      query: consulta
    })).rejects.toThrow('Cannot query field')
  })

  test('mantiene la coherencia de préstamos y disponibilidad entre REST y GraphQL', async () => {
    const { data } = await cliente.query({
      query: OBTENER_USUARIOS
    })

    const respuesta = await fetch(
      'http://localhost/api/libros'
    )

    const libros = await respuesta.json()

    const activos = data.usuarios.flatMap((usuario) =>
      usuario.prestamos
        .filter((item) => item.fechaDevolucion === null)
        .map((item) => ({
          ...item,
          lector: usuario.nombre
        }))
    )

    for (const libro of libros) {
      const relacionados = activos.filter(
        (item) => item.libro.id === String(libro.id)
      )

      expect(libro.prestadas).toBe(
        relacionados.length
      )

      expect(libro.disponibles).toBe(
        libro.copias - relacionados.length
      )

      expect(libro.lectores).toHaveLength(
        relacionados.length
      )

      expect(libro.lectores).toEqual(
        expect.arrayContaining(
          relacionados.map((item) => item.lector)
        )
      )
    }
  })
})