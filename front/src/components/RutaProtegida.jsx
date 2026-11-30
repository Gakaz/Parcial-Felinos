import { Navigate, useLocation } from "react-router-dom"
import { useSession } from "../hooks/useSession.js"

// Envuelve una página que solo puede ver alguien logueado.
// Si no hay sesión, lo manda al login y recuerda a qué página quería entrar.
export default function RutaProtegida({ children }) {
  const { usuario } = useSession()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to="/login" state={{ desde: location.pathname }} replace />
  }
  return children
}
