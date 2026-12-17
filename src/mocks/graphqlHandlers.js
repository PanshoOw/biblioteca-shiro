import { buildSchema, graphql as ejecutarGraphQL } from 'graphql'
import { graphql } from 'msw/graphql'
import { HttpResponse } from 'msw/http'
import { usuarios, prestamos } from './prestamos.js'
import { libros } from './libros.js'
import { urlApi } from '../utils/urlApi.js'

// Esquema GraphQL
const esquema = buildSchema(`
  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
  }

  type Prestamo {
    id: ID!
    libro: Libro!
    fechaPrestamo: String!
    fechaLimite: String!
    fechaDevolucion: String
  }

  type Usuario {
    id: ID!
    nombre: String!
    prestamos: [Prestamo!]!
  }

  type Query {
    usuarios: [Usuario!]!
  }
`)

// Relacionar usuarios, préstamos y libros
function obtenerUsuarios() {
  return usuarios.map((usuario) => ({
    id: usuario.id,
    nombre: usuario.nombre,

    prestamos: prestamos
      .filter(
        (prestamo) => prestamo.usuarioId === usuario.id
      )
      .map((prestamo) => ({
        ...prestamo,

        libro: libros.find(
          (libro) => libro.id === prestamo.libroId
        )
      }))
  }))
}

// Endpoint GraphQL
const apiGraphQL = graphql.link(urlApi('graphql'))

export const graphqlHandlers = [
  apiGraphQL.operation(async ({
    query,
    variables,
    operationName
  }) => {
    const resultado = await ejecutarGraphQL({
      schema: esquema,
      source: query,
      variableValues: variables,
      operationName: operationName || undefined,

      rootValue: {
        usuarios: obtenerUsuarios
      }
    })

    return HttpResponse.json(resultado)
  })
]