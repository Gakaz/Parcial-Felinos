import { useParams } from "react-router-dom"
import { useDatos } from "../../hooks/useDatos.js"
import { getUsuario } from "../../services/usuarios.service.js"
import UsuarioForm from "../../components/UsuarioForm.jsx"

// Sirve para /admin/usuarios/nuevo y /admin/usuarios/:id/editar
export default function AdminUsuarioFormulario() {
  const { id } = useParams()
  const { datos: usuario, cargando, error } = useDatos(() => (id ? getUsuario(id) : Promise.resolve(null)), [id])

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">{error}</p>

  return <UsuarioForm key={id ?? "nuevo"} usuario={usuario} />
}
