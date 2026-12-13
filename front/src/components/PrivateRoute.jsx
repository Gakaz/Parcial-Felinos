import { Navigate, useLocation } from "react-router-dom"
import { useSession } from "../hooks/useSession.js"

// Envuelve una página que solo puede ver alguien logueado.
// Si no hay sesión, lo manda al login y recuerda a qué página quería entrar.
// Con "soloAdmin" además exige que el usuario sea administrador.
export default function PrivateRoute({ children, soloAdmin = false }) {
  const { usuario } = useSession()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to="/login" state={{ desde: location.pathname }} replace />
  }
  if (soloAdmin && usuario.rol !== "admin") {
    return <p className="mensaje error">Esta sección es solo para administradores.</p>
  }
  return children
}
