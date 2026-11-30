import { useParams } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { useSession } from "../hooks/useSession.js"
import { getRefugio } from "../services/refugios.service.js"
import { puedeModificar } from "../utils/permisos.js"
import RefugioForm from "../components/RefugioForm.jsx"

// Sirve para dos rutas: /refugios/nuevo (sin id) y /refugios/:id/editar (con id).
export default function RefugioFormulario() {
  const { id } = useParams()
  const { usuario } = useSession()

  const { datos: refugio, cargando, error } = useDatos(
    () => (id ? getRefugio(id) : Promise.resolve(null)),
    [id]
  )

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">{error}</p>

  if (refugio && !puedeModificar(usuario, refugio)) {
    return <p className="mensaje error">No tenés permiso para editar este refugio.</p>
  }

  return <RefugioForm key={id ?? "nuevo"} refugio={refugio} />
}
