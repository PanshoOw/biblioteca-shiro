/** @jest-environment node */

import { describe, expect, test } from '@jest/globals'
import { urlApi } from '../../src/utils/urlApi.js'

describe('urlApi', () => {
  test('construye la URL del servicio en un entorno sin navegador', () => {
    expect(
      urlApi('api/libros')
    ).toBe('http://localhost/api/libros')

    expect(
      urlApi('graphql')
    ).toBe('http://localhost/graphql')
  })
})