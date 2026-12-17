import { describe, expect, test } from '@jest/globals'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '../helpers/servidor.js'
import { renderizar } from '../helpers/renderizar.jsx'
import App from '../../src/App.jsx'

describe('Navegación de Biblioteca Shiro', () => {
  test('muestra el inicio y permite navegar al catálogo', async () => {
    const usuario = userEvent.setup()

    renderizar(<App />)

    expect(screen.getByRole('heading', {
      name: /Cada libro, una nueva historia/
    })).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar catálogo'
      })
    )

    expect(await screen.findByRole('heading', {
      name: 'Catálogo de libros'
    })).toBeInTheDocument()

    expect(screen.getByRole('link', {
      name: 'Catálogo'
    })).toHaveAttribute('aria-current', 'page')
  })

  test('conserva el filtro de Redux al visitar otra página', async () => {
    const usuario = userEvent.setup()

    const { store } = renderizar(
      <App />,
      '/catalogo'
    )

    await usuario.selectOptions(
      await screen.findByLabelText('Género literario'),
      'Poesía'
    )

    await usuario.click(
      screen.getByRole('link', {
        name: 'Usuarios'
      })
    )

    expect(
      await screen.findByText('Camila Soto')
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Catálogo'
      })
    )

    expect(
      await screen.findByLabelText('Género literario')
    ).toHaveValue('Poesía')

    expect(
      screen.getAllByRole('listitem')
    ).toHaveLength(2)

    expect(
      store.getState().filtros.genero
    ).toBe('Poesía')
  })

  test('permite regresar al inicio desde una ruta inexistente', async () => {
    const usuario = userEvent.setup()

    renderizar(
      <App />,
      '/ruta-inexistente'
    )

    expect(screen.getByRole('heading', {
      name: 'Página no encontrada'
    })).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio'
      })
    )

    expect(screen.getByRole('link', {
      name: 'Explorar catálogo'
    })).toBeInTheDocument()
  })
})