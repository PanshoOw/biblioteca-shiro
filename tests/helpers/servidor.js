import {
  beforeAll,
  afterEach,
  afterAll
} from '@jest/globals'

import { server } from '../../src/mocks/server.js'

beforeAll(() => {
  server.listen({
    onUnhandledFrame: 'error'
  })
})

afterEach(() => {
  server.resetHandlers()
})

afterAll(() => {
  server.close()
})

export { server }