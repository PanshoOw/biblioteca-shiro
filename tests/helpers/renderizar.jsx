import { afterEach } from '@jest/globals'
import { cleanup, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { Provider } from 'react-redux'
import { ApolloProvider } from '@apollo/client/react'
import { crearStore } from '../../src/store/store.js'
import { crearApolloClient } from '../../src/graphql/apolloClient.js'
import { bibliotecaApi } from '../../src/services/bibliotecaApi.js'

const instancias = []

export function renderizar(componente, ruta = '/') {
  const store = crearStore()
  const cliente = crearApolloClient()

  instancias.push({ store, cliente })

  return {
    store,

    ...render(
      <Provider store={store}>
        <ApolloProvider client={cliente}>
          <MemoryRouter initialEntries={[ruta]}>
            {componente}
          </MemoryRouter>
        </ApolloProvider>
      </Provider>
    )
  }
}

afterEach(() => {
  cleanup()

  for (const { store, cliente } of instancias) {
    store.dispatch(
      bibliotecaApi.util.resetApiState()
    )

    cliente.stop()
  }

  instancias.length = 0
})