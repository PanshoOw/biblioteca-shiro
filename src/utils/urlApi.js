export function urlApi(ruta) {
  const base = globalThis.location?.href ?? 'http://localhost/'

  return new URL(ruta, base).href
}