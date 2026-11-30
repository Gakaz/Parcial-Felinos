import { createContext, useEffect, useState } from "react"
import { setToken, setManejadorSesionVencida } from "../services/api.js"
import { loginUsuario } from "../services/usuarios.service.js"

// El Context permite que cualquier componente lea la sesión sin pasarla de padre a hijo (props).
export const SessionContext = createContext(null)

const CLAVE = "sesion-felinos"

// Un JWT tiene 3 partes separadas por puntos; la del medio guarda los datos, incluida la fecha de vencimiento.
function tokenVencido(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

// Al abrir la página, recupera la sesión guardada en el navegador (si todavía no venció).
function leerSesionGuardada() {
  try {
    const guardada = JSON.parse(localStorage.getItem(CLAVE))
    if (!guardada?.token || tokenVencido(guardada.token)) {
      localStorage.removeItem(CLAVE)
      return null
    }
    setToken(guardada.token)
    return guardada
  } catch {
    return null
  }
}

export function SessionProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada)

  function guardar(nueva) {
    setSesion(nueva)
    setToken(nueva?.token ?? null)
    try {
      if (nueva) localStorage.setItem(CLAVE, JSON.stringify(nueva))
      else localStorage.removeItem(CLAVE)
    } catch {
      // si el navegador no deja guardar, la sesión dura mientras la página esté abierta
    }
  }

  async function iniciarSesion(credenciales) {
    const { token, usuario } = await loginUsuario(credenciales)
    guardar({ token, usuario })
  }

  function cerrarSesion() {
    guardar(null)
  }

  // Si el backend dice que el token venció, cerramos la sesión.
  useEffect(() => {
    setManejadorSesionVencida(() => guardar(null))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const valor = {
    usuario: sesion?.usuario ?? null,
    token: sesion?.token ?? null,
    iniciarSesion,
    cerrarSesion,
  }

  return <SessionContext.Provider value={valor}>{children}</SessionContext.Provider>
}
