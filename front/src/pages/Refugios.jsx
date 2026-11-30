import { Link } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { useSession } from "../hooks/useSession.js"
import { getRefugios } from "../services/refugios.service.js"
import RefugioCard from "../components/RefugioCard.jsx"

export default function Refugios() {
  const { usuario } = useSession()
  const { datos: refugios, cargando, error } = useDatos(getRefugios, [])

  return (
    <section>
      <div className="cabecera">
        <h1>Refugios</h1>
        {usuario && (
          <Link className="boton" to="/refugios/nuevo">
            Agregar refugio
          </Link>
        )}
      </div>

      {cargando && <p className="mensaje">Cargando...</p>}
      {error && <p className="mensaje error">{error}</p>}
      {refugios?.length === 0 && <p className="mensaje">Todavía no hay refugios cargados.</p>}
      {refugios?.length > 0 && (
        <div className="grilla">
          {refugios.map((refugio) => (
            <RefugioCard key={refugio._id} refugio={refugio} />
          ))}
        </div>
      )}
    </section>
  )
}
