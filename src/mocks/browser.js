import { setupWorker } from 'msw/browser'
import { handlers } from './handlers.js'
import { graphqlHandlers } from './graphqlHandlers.js'

export const worker = setupWorker(
  ...handlers,
  ...graphqlHandlers
)