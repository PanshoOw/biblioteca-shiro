import { describe, expect, test } from '@jest/globals'
import { filtrarLibros } from '../../src/utils/filtrarLibros.js'

const libros = [
  { id: 1, genero: 'Novela' },
  { id: 2, genero: 'Poesía' },
  { id: 3, genero: 'Novela' }
]

describe('filtrarLibros', () => {
  test('devuelve todos los libros si no se selecciona género', () => {
    expect(filtrarLibros(libros, '')).toEqual(libros)
  })

  test('filtra los libros por el género seleccionado', () => {
    expect(filtrarLibros(libros, 'Novela')).toEqual([
      libros[0],
      libros[2]
    ])
  })

  test('devuelve una lista vacía cuando no hay coincidencias', () => {
    expect(filtrarLibros(libros, 'Cuento')).toEqual([])
  })

  test('admite un catálogo vacío', () => {
    expect(filtrarLibros([], '')).toEqual([])
  })

  test('limita los resultados a diez libros del género seleccionado', () => {
    const catalogo = Array.from(
      { length: 12 },
      (_, id) => ({
        id,
        genero: 'Novela'
      })
    )

    expect(
      filtrarLibros(catalogo, 'Novela')
    ).toEqual(catalogo.slice(0, 10))

    expect(catalogo).toHaveLength(12)
  })

  test('aplica el límite de diez a cada género de forma independiente', () => {
    const catalogo = Array.from(
      { length: 24 },
      (_, id) => ({
        id,
        genero: id % 2 === 0 ? 'Novela' : 'Poesía'
      })
    )

    const resultado = filtrarLibros(catalogo, '')

    expect(resultado).toHaveLength(20)

    expect(
      resultado.filter((libro) => libro.genero === 'Novela')
    ).toHaveLength(10)

    expect(
      resultado.filter((libro) => libro.genero === 'Poesía')
    ).toHaveLength(10)
  })
})