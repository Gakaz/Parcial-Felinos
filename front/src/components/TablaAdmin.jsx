import { Link } from "react-router-dom"

// Tabla del panel. columnas: [{ titulo, valor(fila) }]
export default function TablaAdmin({ titulo, nuevo, columnas, filas, cargando, error, rutaEditar, onEliminar, puedeEliminar }) {
  return (
    <section>
      <div className="cabecera">
        <h2>{titulo}</h2>
        <Link className="boton" to={nuevo.ruta}>
          {nuevo.texto}
        </Link>
      </div>

      {error && <p className="aviso-error">{error}</p>}
      {cargando && <p className="mensaje">Cargando...</p>}
      {filas?.length === 0 && <p className="mensaje">Todavía no hay datos.</p>}
      {filas?.length > 0 && (
        <div className="tabla-scroll">
          <table className="tabla">
            <thead>
              <tr>
                {columnas.map((c) => (
                  <th key={c.titulo}>{c.titulo}</th>
                ))}
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((fila) => (
                <tr key={fila._id}>
                  {columnas.map((c) => (
                    <td key={c.titulo}>{c.valor(fila)}</td>
                  ))}
                  <td className="tabla-acciones">
                    <Link className="boton secundario" to={rutaEditar(fila)}>
                      Editar
                    </Link>
                    {(puedeEliminar?.(fila) ?? true) && (
                      <button className="boton peligro" onClick={() => onEliminar(fila._id, fila.nombre)}>
                        Eliminar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
