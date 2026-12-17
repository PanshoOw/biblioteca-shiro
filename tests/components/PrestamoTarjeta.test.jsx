import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import { render, screen } from '@testing-library/react'
import PrestamoTarjeta from '../../src/components/PrestamoTarjeta.jsx'

const prestamo = {
  id: 1,
  fechaPrestamo: '2026-12-05',
  fechaLimite: '2026-12-19',
  fechaDevolucion: null,

  libro: {
    id: 1,
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    isbn: '9789871138906'
  }
}

beforeEach(() => {
  jest.useFakeTimers({
    now: new Date('2026-12-16T15:00:00Z')
  })
})

afterEach(() => {
  jest.useRealTimers()
})

describe('PrestamoTarjeta', () => {
  test('muestra los datos del libro y las fechas de un préstamo vigente', () => {
    render(
      <ul>
        <PrestamoTarjeta prestamo={prestamo} />
      </ul>
    )

    expect(screen.getByRole('heading', {
      name: 'La casa de los espíritus'
    })).toBeInTheDocument()

    expect(
      screen.getByText('Isabel Allende')
    ).toBeInTheDocument()

    expect(
      screen.getByText('ISBN 9789871138906')
    ).toBeInTheDocument()

    expect(
      screen.getByText('05/12/2026')
    ).toBeInTheDocument()

    expect(
      screen.getByText('19/12/2026')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Vigente')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Pendiente')
    ).toBeInTheDocument()
  })

  test('identifica un préstamo vencido', () => {
    render(
      <ul>
        <PrestamoTarjeta prestamo={{
          ...prestamo,
          fechaLimite: '2026-12-12'
        }} />
      </ul>
    )

    expect(
      screen.getByText('Vencido')
    ).toHaveClass('text-red-800')
  })

  test('muestra el estado y la fecha efectiva de devolución', () => {
    render(
      <ul>
        <PrestamoTarjeta prestamo={{
          ...prestamo,
          fechaDevolucion: '2026-12-10'
        }} />
      </ul>
    )

    expect(
      screen.getByText('Devuelto')
    ).toBeInTheDocument()

    expect(
      screen.getByText('10/12/2026')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Pendiente')
    ).not.toBeInTheDocument()
  })
})