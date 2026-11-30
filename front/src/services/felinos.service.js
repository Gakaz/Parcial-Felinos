import { pedir } from "./api.js"

// filtros: { seccion, nombre, especie, refugio, adoptado }. Los vacíos se ignoran.
export function getFelinos(filtros = {}) {
  const params = new URLSearchParams()
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor !== undefined && valor !== null && valor !== "") params.append(clave, valor)
  }
  const texto = params.toString()
  return pedir(`/felinos${texto ? `?${texto}` : ""}`)
}

export const getFelino = (id) => pedir(`/felinos/${id}`)
export const crearFelino = (datos) => pedir("/felinos", { metodo: "POST", body: datos })
export const actualizarFelino = (id, datos) => pedir(`/felinos/${id}`, { metodo: "PUT", body: datos })
export const eliminarFelino = (id) => pedir(`/felinos/${id}`, { metodo: "DELETE" })
