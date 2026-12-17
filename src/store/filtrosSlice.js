import { createSlice } from '@reduxjs/toolkit'

const filtrosSlice = createSlice({
  name: 'filtros',

  initialState: {
    genero: ''
  },

  reducers: {
    cambiarGenero(estado, accion) {
      estado.genero = accion.payload
    }
  }
})

export const { cambiarGenero } = filtrosSlice.actions

export default filtrosSlice.reducer