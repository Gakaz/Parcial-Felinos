// Dirección de la API. Si existe VITE_API_URL en un archivo .env del front, usa esa;
// si no, usa la del backend local.
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3333/api"

// Token JWT de la sesión. Más adelante lo va a cargar el contexto de sesión.
let tokenActual = null
export function setToken(token) {
  tokenActual = token
}

// Función que se ejecuta si el backend responde 401 estando logueados (token vencido).
let alVencerSesion = null
export function setManejadorSesionVencida(funcion) {
  alVencerSesion = funcion
}

// Función única para hablar con el backend. Todos los services la usan.
export async function pedir(ruta, { metodo = "GET", body } = {}) {
  const headers = {}
  if (body) headers["Content-Type"] = "application/json"
  if (tokenActual) headers.Authorization = `Bearer ${tokenActual}`

  let respuesta
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error("No se pudo conectar con el servidor")
  }

  const datos = await respuesta.json().catch(() => null)

  if (respuesta.status === 401 && tokenActual) alVencerSesion?.()

  if (!respuesta.ok) {
    const error = new Error(datos?.mensaje ?? "Ocurrió un error")
    error.errores = datos?.errores // lista de errores de validación del backend
    error.status = respuesta.status
    throw error
  }
  return datos
}
