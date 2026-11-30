import { useEffect, useState } from "react"

// Hook propio: ejecuta una función que pide datos a la API y devuelve
// { datos, cargando, error }. Se vuelve a ejecutar cuando cambian las dependencias.
export function useDatos(cargar, dependencias = []) {
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false // evita guardar una respuesta vieja si ya cambió la búsqueda
    setCargando(true)
    setError(null)

    cargar()
      .then((resultado) => {
        if (!cancelado) setDatos(resultado)
      })
      .catch((e) => {
        if (!cancelado) setError(e.message)
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })

    return () => {
      cancelado = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)

  return { datos, cargando, error }
}
