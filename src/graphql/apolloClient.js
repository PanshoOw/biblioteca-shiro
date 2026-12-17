import {
  ApolloClient,
  HttpLink,
  InMemoryCache
} from '@apollo/client'

import { urlApi } from '../utils/urlApi.js'

export function crearApolloClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: urlApi('graphql')
    }),

    cache: new InMemoryCache()
  })
}