import { useListaAdmin } from "../../hooks/useListaAdmin.js"
import { useSession } from "../../hooks/useSession.js"
import { getUsuarios, eliminarUsuario } from "../../services/usuarios.service.js"
import TablaAdmin from "../../components/TablaAdmin.jsx"

export default function AdminUsuarios() {
  const { usuario } = useSession()
  const { datos, cargando, error, eliminar } = useListaAdmin(getUsuarios, eliminarUsuario)

  return (
    <TablaAdmin
      titulo="Usuarios"
      nuevo={{ ruta: "/admin/usuarios/nuevo", texto: "Agregar usuario" }}
      columnas={[
        { titulo: "Nombre", valor: (u) => u.nombre },
        { titulo: "Email", valor: (u) => u.email },
        { titulo: "Rol", valor: (u) => u.rol ?? "user" },
      ]}
      filas={datos}
      cargando={cargando}
      error={error}
      rutaEditar={(u) => `/admin/usuarios/${u._id}/editar`}
      onEliminar={eliminar}
      puedeEliminar={(u) => u._id !== usuario.id} // el admin no puede borrarse a sí mismo
    />
  )
}
