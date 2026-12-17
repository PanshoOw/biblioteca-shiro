import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'
import { graphqlHandlers } from './graphqlHandlers.js'

export const server = setupServer(
  ...handlers,
  ...graphqlHandlers
)