import { useListaAdmin } from "../../hooks/useListaAdmin.js"
import { getRefugios, eliminarRefugio } from "../../services/refugios.service.js"
import TablaAdmin from "../../components/TablaAdmin.jsx"

export default function AdminRefugios() {
  const { datos, cargando, error, eliminar } = useListaAdmin(getRefugios, eliminarRefugio)

  return (
    <TablaAdmin
      titulo="Refugios"
      nuevo={{ ruta: "/refugios/nuevo", texto: "Agregar refugio" }}
      columnas={[
        { titulo: "Nombre", valor: (r) => r.nombre },
        { titulo: "Descripción", valor: (r) => <span className="recorte">{r.descripcion}</span> },
      ]}
      filas={datos}
      cargando={cargando}
      error={error}
      rutaEditar={(r) => `/refugios/${r._id}/editar`}
      onEliminar={eliminar}
    />
  )
}
