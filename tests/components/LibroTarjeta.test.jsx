import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import LibroTarjeta from '../../src/components/LibroTarjeta.jsx'

const libro = {
  id: 1,
  titulo: 'La casa de los espíritus',
  autor: 'Isabel Allende',
  genero: 'Novela',
  isbn: '9789871138906',
  disponibles: 3,
  prestadas: 2,
  lectores: ['Camila Soto', 'Martín Rojas']
}

describe('LibroTarjeta', () => {
  test('muestra los datos bibliográficos y la disponibilidad', () => {
    render(
      <ul>
        <LibroTarjeta libro={libro} />
      </ul>
    )

    expect(screen.getByRole('heading', {
      name: libro.titulo
    })).toBeInTheDocument()

    expect(
      screen.getByText('Isabel Allende')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Novela')
    ).toBeInTheDocument()

    expect(
      screen.getByText('ISBN 9789871138906')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Disponibles 3')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Prestadas 2')
    ).toBeInTheDocument()
  })

  test('identifica a los lectores con ejemplares prestados', () => {
    render(
      <ul>
        <LibroTarjeta libro={libro} />
      </ul>
    )

    expect(
      screen.getByText('En préstamo a Camila Soto, Martín Rojas')
    ).toBeInTheDocument()
  })

  test('destaca los libros sin ejemplares disponibles', () => {
    render(
      <ul>
        <LibroTarjeta libro={{
          ...libro,
          disponibles: 0
        }} />
      </ul>
    )

    expect(
      screen.getByText('Disponibles 0')
    ).toHaveClass('text-red-800')
  })

  test('informa que un libro no tiene préstamos activos', () => {
    render(
      <ul>
        <LibroTarjeta libro={{
          ...libro,
          lectores: [],
          prestadas: 0
        }} />
      </ul>
    )

    expect(
      screen.getByText('Sin préstamos activos')
    ).toBeInTheDocument()
  })
})