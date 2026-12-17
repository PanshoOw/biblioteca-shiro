import { gql } from '@apollo/client'

export const OBTENER_USUARIOS = gql`
  query ObtenerUsuarios {
    usuarios {
      id
      nombre

      prestamos {
        id
        fechaPrestamo
        fechaLimite
        fechaDevolucion

        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`