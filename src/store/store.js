import { configureStore } from '@reduxjs/toolkit'
import filtrosReducer from './filtrosSlice.js'
import { bibliotecaApi } from '../services/bibliotecaApi.js'

export function crearStore() {
  return configureStore({
    reducer: {
      filtros: filtrosReducer,
      [bibliotecaApi.reducerPath]: bibliotecaApi.reducer
    },

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(
        bibliotecaApi.middleware
      )
  })
}