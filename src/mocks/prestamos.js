// Usuarios ficticios de la biblioteca
export const usuarios = [
  {
    id: 1,
    nombre: 'Camila Soto'
  },
  {
    id: 2,
    nombre: 'Martín Rojas'
  },
  {
    id: 3,
    nombre: 'Valentina Díaz'
  },
  {
    id: 4,
    nombre: 'Tomás Vera'
  }
]

// Historial de préstamos
export const prestamos = [
  {
    id: 1,
    usuarioId: 1,
    libroId: 1,
    fechaPrestamo: '2026-12-05',
    fechaLimite: '2026-12-19',
    fechaDevolucion: null
  },
  {
    id: 2,
    usuarioId: 2,
    libroId: 1,
    fechaPrestamo: '2026-12-09',
    fechaLimite: '2026-12-23',
    fechaDevolucion: null
  },
  {
    id: 3,
    usuarioId: 1,
    libroId: 3,
    fechaPrestamo: '2026-11-28',
    fechaLimite: '2026-12-12',
    fechaDevolucion: null
  },
  {
    id: 4,
    usuarioId: 3,
    libroId: 4,
    fechaPrestamo: '2026-12-01',
    fechaLimite: '2026-12-15',
    fechaDevolucion: '2026-12-10'
  },
  {
    id: 5,
    usuarioId: 3,
    libroId: 2,
    fechaPrestamo: '2026-12-11',
    fechaLimite: '2026-12-25',
    fechaDevolucion: null
  }
]