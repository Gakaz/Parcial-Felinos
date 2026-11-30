import { ErrorHTTP } from "./errores.js"

// Un usuario puede modificar un registro si es admin o si es quien lo creó.
export function puedeModificar(usuario, recurso) {
  if (usuario?.rol === "admin") return true
  return Boolean(recurso.creadoPor) && recurso.creadoPor.toString() === usuario?.id
}

// Si no tiene permiso, corta con un error 403 (prohibido).
export function exigirPermiso(usuario, recurso, accion) {
  if (!puedeModificar(usuario, recurso)) {
    throw new ErrorHTTP(403, `No tenés permiso para ${accion}`)
  }
}
