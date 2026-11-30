// Misma regla que en el backend: puede modificar un registro el admin o quien lo creó.
// (El backend es quien lo hace cumplir de verdad; esto solo decide qué botones mostrar.)
export function puedeModificar(usuario, recurso) {
  if (!usuario) return false
  if (usuario.rol === "admin") return true
  return Boolean(recurso.creadoPor) && recurso.creadoPor === usuario.id
}
