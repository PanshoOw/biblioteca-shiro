import { describe, expect, test } from '@jest/globals'

import filtrosReducer, {
  cambiarGenero
} from '../../src/store/filtrosSlice.js'

import { crearStore } from '../../src/store/store.js'

describe('filtrosSlice', () => {
  test('inicializa el estado sin un género seleccionado', () => {
    expect(
      filtrosReducer(undefined, { type: '@@INIT' })
    ).toEqual({
      genero: ''
    })
  })

  test('actualiza el género mediante una acción de Redux', () => {
    const estado = { genero: '' }

    expect(
      filtrosReducer(estado, cambiarGenero('Poesía'))
    ).toEqual({
      genero: 'Poesía'
    })

    expect(estado.genero).toBe('')
  })

  test('restablece el filtro al seleccionar todos los géneros', () => {
    const estado = { genero: 'Novela' }

    expect(
      filtrosReducer(estado, cambiarGenero(''))
    ).toEqual({
      genero: ''
    })
  })

  test('crea stores independientes con su propio estado', () => {
    const primero = crearStore()
    const segundo = crearStore()

    primero.dispatch(cambiarGenero('Cuento'))

    expect(
      primero.getState().filtros.genero
    ).toBe('Cuento')

    expect(
      segundo.getState().filtros.genero
    ).toBe('')
  })
})