// Convierte los errores de zod en un objeto { campo: "mensaje" } para mostrarlos en cada input.
export function erroresDeZod(error) {
  const errores = {}
  for (const issue of error.issues) {
    const campo = issue.path[0]
    if (campo && !errores[campo]) errores[campo] = issue.message
  }
  return errores
}

// Lo mismo pero para los errores que devuelve el backend: [{ campo, mensaje }]
export function erroresDeBackend(lista = []) {
  const errores = {}
  for (const { campo, mensaje } of lista) {
    if (campo && !errores[campo]) errores[campo] = mensaje
  }
  return errores
}
