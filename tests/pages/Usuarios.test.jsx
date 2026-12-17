import { describe, expect, test } from '@jest/globals'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql } from 'msw/graphql'
import { HttpResponse } from 'msw/http'
import { server } from '../helpers/servidor.js'
import { renderizar } from '../helpers/renderizar.jsx'
import Usuarios from '../../src/pages/Usuarios.jsx'

const api = graphql.link('http://localhost/graphql')

describe('Usuarios', () => {
  test('muestra la carga y los usuarios con sus préstamos', async () => {
    renderizar(<Usuarios />)

    expect(
      screen.getByText('Cargando usuarios…')
    ).toBeInTheDocument()

    expect(
      await screen.findByText('Camila Soto')
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('heading', { level: 2 })
    ).toHaveLength(4)

    expect(
      screen.getAllByRole('heading', { level: 3 })
    ).toHaveLength(5)

    expect(
      screen.getByText('Sin préstamos registrados.')
    ).toBeInTheDocument()

    expect(
      screen.getByText('10/12/2026')
    ).toBeInTheDocument()
  })

  test('informa cuando no hay usuarios registrados', async () => {
    server.use(
      api.query('ObtenerUsuarios', () =>
        HttpResponse.json({
          data: { usuarios: [] }
        })
      )
    )

    renderizar(<Usuarios />)

    expect(
      await screen.findByText('No hay usuarios registrados.')
    ).toBeInTheDocument()
  })

  test('maneja errores GraphQL y permite recuperar la consulta', async () => {
    const usuario = userEvent.setup()

    server.use(
      api.query('ObtenerUsuarios', () =>
        HttpResponse.json({
          errors: [{ message: 'Error temporal' }]
        })
      )
    )

    renderizar(<Usuarios />)

    expect(
      await screen.findByText(
        'No se pudieron cargar los usuarios y sus préstamos.'
      )
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar'
      })
    )

    expect(
      await screen.findByText(
        'No se pudieron cargar los usuarios y sus préstamos.'
      )
    ).toBeInTheDocument()

    server.resetHandlers()

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar'
      })
    )

    expect(
      await screen.findByText('Camila Soto')
    ).toBeInTheDocument()
  })
})