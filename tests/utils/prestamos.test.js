import {
  afterEach,
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import {
  formatearFecha,
  obtenerEstadoPrestamo
} from '../../src/utils/prestamos.js'

const prestamo = {
  fechaLimite: '2026-12-16',
  fechaDevolucion: null
}

afterEach(() => {
  jest.useRealTimers()
})

describe('formatearFecha', () => {
  test('convierte una fecha ISO al formato día/mes/año', () => {
    expect(
      formatearFecha('2026-12-05')
    ).toBe('05/12/2026')
  })
})

describe('obtenerEstadoPrestamo', () => {
  test('reconoce un préstamo dentro del plazo', () => {
    expect(
      obtenerEstadoPrestamo(prestamo, '2026-12-15')
    ).toBe('Vigente')
  })

  test('mantiene vigente el préstamo en el día de vencimiento', () => {
    expect(
      obtenerEstadoPrestamo(prestamo, '2026-12-16')
    ).toBe('Vigente')
  })

  test('reconoce un préstamo vencido', () => {
    expect(
      obtenerEstadoPrestamo(prestamo, '2026-12-17')
    ).toBe('Vencido')
  })

  test('prioriza la devolución registrada', () => {
    expect(
      obtenerEstadoPrestamo({
        ...prestamo,
        fechaDevolucion: '2026-12-14'
      }, '2026-12-17')
    ).toBe('Devuelto')
  })

  test('calcula la fecha actual según el horario de Chile', () => {
    jest.useFakeTimers({
      now: new Date('2026-12-17T01:30:00Z')
    })

    expect(
      obtenerEstadoPrestamo(prestamo)
    ).toBe('Vigente')
  })
})