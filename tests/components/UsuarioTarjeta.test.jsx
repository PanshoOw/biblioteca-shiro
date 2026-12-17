import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import UsuarioTarjeta from '../../src/components/UsuarioTarjeta.jsx'

const usuario = {
  id: 1,
  nombre: 'Camila Soto',

  prestamos: [
    {
      id: 1,
      fechaPrestamo: '2026-12-05',
      fechaLimite: '2026-12-19',
      fechaDevolucion: null,

      libro: {
        titulo: 'La casa de los espíritus',
        autor: 'Isabel Allende',
        isbn: '9789871138906'
      }
    },
    {
      id: 2,
      fechaPrestamo: '2026-12-01',
      fechaLimite: '2026-12-15',
      fechaDevolucion: '2026-12-10',

      libro: {
        titulo: 'Hijo de ladrón',
        autor: 'Manuel Rojas',
        isbn: '9789561231047'
      }
    }
  ]
}

describe('UsuarioTarjeta', () => {
  test('muestra el nombre y la cantidad de préstamos activos', () => {
    render(
      <ul>
        <UsuarioTarjeta usuario={usuario} />
      </ul>
    )

    expect(screen.getByRole('heading', {
      name: 'Camila Soto'
    })).toBeInTheDocument()

    expect(
      screen.getByText('Préstamos activos: 1')
    ).toBeInTheDocument()
  })

  test('muestra tanto los préstamos activos como los devueltos', () => {
    render(
      <ul>
        <UsuarioTarjeta usuario={usuario} />
      </ul>
    )

    expect(screen.getByRole('heading', {
      name: 'La casa de los espíritus'
    })).toBeInTheDocument()

    expect(screen.getByRole('heading', {
      name: 'Hijo de ladrón'
    })).toBeInTheDocument()
  })

  test('informa cuando el usuario no tiene préstamos registrados', () => {
    render(
      <ul>
        <UsuarioTarjeta usuario={{
          ...usuario,
          prestamos: []
        }} />
      </ul>
    )

    expect(
      screen.getByText('Préstamos activos: 0')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Sin préstamos registrados.')
    ).toBeInTheDocument()
  })
})