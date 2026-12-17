export function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('/')
}

export function obtenerEstadoPrestamo(
  prestamo,
  hoy = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Santiago'
  }).format(new Date())
) {
  if (prestamo.fechaDevolucion) {
    return 'Devuelto'
  }

  if (prestamo.fechaLimite < hoy) {
    return 'Vencido'
  }

  return 'Vigente'
}