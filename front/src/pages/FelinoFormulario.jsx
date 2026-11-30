import { useParams } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { useSession } from "../hooks/useSession.js"
import { getFelino } from "../services/felinos.service.js"
import { puedeModificar } from "../utils/permisos.js"
import FelinoForm from "../components/FelinoForm.jsx"

// Sirve para dos rutas: /felinos/nuevo (sin id) y /felinos/:id/editar (con id).
export default function FelinoFormulario() {
  const { id } = useParams()
  const { usuario } = useSession()

  // Si hay id, primero traemos el felino para rellenar el formulario.
  const { datos: felino, cargando, error } = useDatos(
    () => (id ? getFelino(id) : Promise.resolve(null)),
    [id]
  )

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">{error}</p>

  // Editar solo está permitido al dueño del felino o a un admin.
  if (felino && !puedeModificar(usuario, felino)) {
    return <p className="mensaje error">No tenés permiso para editar este felino.</p>
  }

  return <FelinoForm key={id ?? "nuevo"} felino={felino} />
}
