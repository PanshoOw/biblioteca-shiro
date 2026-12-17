import { describe, expect, test } from '@jest/globals'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { server } from '../helpers/servidor.js'
import { renderizar } from '../helpers/renderizar.jsx'
import Catalogo from '../../src/pages/Catalogo.jsx'

const endpoint = 'http://localhost/api/libros'

describe('Catalogo', () => {
  test('muestra el estado de carga y los seis libros', async () => {
    renderizar(<Catalogo />)

    expect(
      screen.getByText('Cargando catálogo…')
    ).toBeInTheDocument()

    expect(
      await screen.findAllByRole('listitem')
    ).toHaveLength(6)
  })

  test('permite filtrar el catálogo y restablecer el filtro', async () => {
    const usuario = userEvent.setup()

    renderizar(<Catalogo />)

    const selector = await screen.findByLabelText(
      'Género literario'
    )

    await usuario.selectOptions(selector, 'Poesía')

    expect(
      screen.getAllByRole('listitem')
    ).toHaveLength(2)

    expect(
      screen.getByText('Desolación')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Altazor')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Sub terra')
    ).not.toBeInTheDocument()

    await usuario.selectOptions(selector, '')

    expect(
      screen.getAllByRole('listitem')
    ).toHaveLength(6)
  })

  test('informa cuando el catálogo está vacío', async () => {
    server.use(
      http.get(endpoint, () => HttpResponse.json([]))
    )

    renderizar(<Catalogo />)

    expect(
      await screen.findByText('No hay libros para mostrar.')
    ).toBeInTheDocument()
  })

  test('informa de los errores de conexión', async () => {
    server.use(
      http.get(endpoint, () => HttpResponse.error())
    )

    renderizar(<Catalogo />)

    expect(
      await screen.findByText('No se pudo conectar con el servidor.')
    ).toBeInTheDocument()
  })

  test('distingue una respuesta JSON inválida', async () => {
    server.use(
      http.get(endpoint, () =>
        HttpResponse.text('{json-invalido')
      )
    )

    renderizar(<Catalogo />)

    expect(
      await screen.findByText(
        'El servidor devolvió una respuesta JSON inválida.'
      )
    ).toBeInTheDocument()
  })

  test('permite reintentar después de un error del servidor', async () => {
    const usuario = userEvent.setup()

    server.use(
      http.get(endpoint, () => HttpResponse.json(
        { mensaje: 'Error temporal' },
        { status: 503 }
      ))
    )

    renderizar(<Catalogo />)

    expect(
      await screen.findByText('No se pudo cargar el catálogo.')
    ).toBeInTheDocument()

    server.resetHandlers()

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar'
      })
    )

    expect(
      await screen.findAllByRole('listitem')
    ).toHaveLength(6)
  })
})