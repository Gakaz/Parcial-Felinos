import { useState } from "react"
import { useDatos } from "./useDatos.js"

// Lógica común de las tablas del panel: traer la lista y borrar un elemento.
export function useListaAdmin(cargar, borrar) {
  const [version, setVersion] = useState(0) // al cambiar, se vuelve a pedir la lista
  const [errorAccion, setErrorAccion] = useState("")
  const { datos, cargando, error } = useDatos(cargar, [version])

  async function eliminar(id, nombre) {
    if (!window.confirm(`¿Seguro que querés eliminar ${nombre}?`)) return
    setErrorAccion("")
    try {
      await borrar(id)
      setVersion((v) => v + 1)
    } catch (e) {
      setErrorAccion(e.message)
    }
  }

  return { datos, cargando: cargando && !datos, error: error || errorAccion, eliminar }
}
