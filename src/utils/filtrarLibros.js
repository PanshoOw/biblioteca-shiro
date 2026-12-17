export function filtrarLibros(libros, genero) {
  const cantidades = new Map()

  return libros.filter((libro) => {
    // Comprobar el género seleccionado
    if (genero && libro.genero !== genero) {
      return false
    }

    const cantidad = cantidades.get(libro.genero) ?? 0

    // Respetar el máximo de diez libros por género
    if (cantidad >= 10) {
      return false
    }

    cantidades.set(libro.genero, cantidad + 1)

    return true
  })
}