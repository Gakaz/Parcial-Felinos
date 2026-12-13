import { useListaAdmin } from "../../hooks/useListaAdmin.js"
import { getFelinos, eliminarFelino } from "../../services/felinos.service.js"
import TablaAdmin from "../../components/TablaAdmin.jsx"

const cargarFelinos = () => getFelinos()

export default function AdminFelinos() {
  const { datos, cargando, error, eliminar } = useListaAdmin(cargarFelinos, eliminarFelino)

  return (
    <TablaAdmin
      titulo="Felinos"
      nuevo={{ ruta: "/felinos/nuevo", texto: "Agregar felino" }}
      columnas={[
        { titulo: "Nombre", valor: (f) => f.nombre },
        { titulo: "Especie", valor: (f) => f.especie },
        { titulo: "Sección", valor: (f) => f.seccion },
        { titulo: "Adoptado", valor: (f) => (f.adoptado ? "Sí" : "No") },
      ]}
      filas={datos}
      cargando={cargando}
      error={error}
      rutaEditar={(f) => `/felinos/${f._id}/editar`}
      onEliminar={eliminar}
    />
  )
}
