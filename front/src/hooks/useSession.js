import { useContext } from "react"
import { SessionContext } from "../context/SessionContext.jsx"

// Atajo para leer la sesión desde cualquier componente: const { usuario } = useSession()
export function useSession() {
  const contexto = useContext(SessionContext)
  if (!contexto) throw new Error("useSession tiene que usarse dentro de SessionProvider")
  return contexto
}
