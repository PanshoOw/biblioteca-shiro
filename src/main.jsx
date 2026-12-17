import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { HashRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'
import { crearApolloClient } from './graphql/apolloClient.js'
import { crearStore } from './store/store.js'
import App from './App.jsx'
import './index.css'

const root = createRoot(document.getElementById('root'))
const store = crearStore()
const apolloClient = crearApolloClient()

try {
  const { worker } = await import('./mocks/browser.js')

  await worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`
    },
    onUnhandledFrame: 'bypass'
  })

  root.render(
    <StrictMode>
      <Provider store={store}>
        <ApolloProvider client={apolloClient}>
          <HashRouter>
            <App />
          </HashRouter>
        </ApolloProvider>
      </Provider>
    </StrictMode>
  )
} catch (error) {
  console.error('Error al iniciar la biblioteca', error)

  root.render(
    <main className="p-8">
      <p role="alert">
        No se pudo iniciar la biblioteca.
      </p>

      <button
        type="button"
        className="mt-4 underline"
        onClick={() => location.reload()}
      >
        Reintentar
      </button>
    </main>
  )
}