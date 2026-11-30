import { Link } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { getSecciones } from "../services/secciones.service.js"
import { getFelinos } from "../services/felinos.service.js"
import FelinoCard from "../components/FelinoCard.jsx"

export default function Home() {
  const { datos: secciones, error: errorSecciones } = useDatos(getSecciones, [])
  const { datos: felinos, cargando, error } = useDatos(() => getFelinos({ adoptado: "false" }), [])

  return (
    <>
      <section className="hero">
        <h1>Dale un hogar a un felino</h1>
        <p>
          Desde gatos domésticos hasta leopardos de las nieves: refugios de todo el mundo
          esperan una familia para estos felinos.
        </p>
      </section>

      <h2>Secciones</h2>
      {errorSecciones && <p className="mensaje error">{errorSecciones}</p>}
      <div className="secciones">
        {secciones?.map((s) => (
          <Link key={s.slug} to={`/secciones/${s.slug}`} className="seccion">
            {s.nombre}
          </Link>
        ))}
      </div>

      <h2>Esperando un hogar</h2>
      {cargando && <p className="mensaje">Cargando...</p>}
      {error && <p className="mensaje error">{error}</p>}
      {felinos && (
        <div className="grilla">
          {felinos.slice(0, 4).map((felino) => (
            <FelinoCard key={felino._id} felino={felino} />
          ))}
        </div>
      )}
    </>
  )
}
