import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { useSession } from "../hooks/useSession.js"
import { getFelino, eliminarFelino } from "../services/felinos.service.js"
import { getRefugio } from "../services/refugios.service.js"
import { puedeModificar } from "../utils/permisos.js"

export default function FelinoDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [errorEliminar, setErrorEliminar] = useState("")

  // Primero pide el felino y después el refugio al que pertenece.
  const { datos, cargando, error } = useDatos(async () => {
    const felino = await getFelino(id)
    const refugio = await getRefugio(felino.refugioId)
    return { felino, refugio }
  }, [id])

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">{error}</p>

  const { felino, refugio } = datos

  async function manejarEliminar() {
    if (!window.confirm(`¿Seguro que querés eliminar a ${felino.nombre}?`)) return
    try {
      await eliminarFelino(felino._id)
      navigate("/felinos")
    } catch (e) {
      setErrorEliminar(e.message)
    }
  }

  return (
    <article className="detalle">
      <img src={felino.imagen} alt={felino.nombre} />
      <div>
        <h1>{felino.nombre}</h1>
        <p className="suave">
          {felino.especie} · {felino.edad} {felino.edad === 1 ? "año" : "años"}
        </p>
        {felino.adoptado ? (
          <span className="etiqueta adoptado">Adoptado</span>
        ) : (
          <span className="etiqueta">En adopción</span>
        )}
        <p>{felino.descripcion}</p>
        <p>
          <a href={felino.link} target="_blank" rel="noreferrer">
            Más información sobre la especie
          </a>
        </p>

        <div className="refugio-caja">
          <img src={refugio.foto} alt={refugio.nombre} />
          <div>
            <h3>
              <Link to={`/refugios/${refugio._id}`}>{refugio.nombre}</Link>
            </h3>
            <p className="suave">{refugio.descripcion}</p>
          </div>
        </div>

        {errorEliminar && <p className="aviso-error">{errorEliminar}</p>}

        <div className="acciones">
          <Link className="boton secundario" to="/felinos">
            Volver
          </Link>
          {puedeModificar(usuario, felino) && (
            <>
              <Link className="boton" to={`/felinos/${felino._id}/editar`}>
                Editar
              </Link>
              <button className="boton peligro" onClick={manejarEliminar}>
                Eliminar
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
