import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { useSession } from "../hooks/useSession.js"
import { getRefugio, getFelinosDeRefugio, eliminarRefugio } from "../services/refugios.service.js"
import { puedeModificar } from "../utils/permisos.js"
import FelinoCard from "../components/FelinoCard.jsx"

export default function RefugioDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [errorEliminar, setErrorEliminar] = useState("")

  // Pide el refugio y sus felinos al mismo tiempo.
  const { datos, cargando, error } = useDatos(async () => {
    const [refugio, felinos] = await Promise.all([getRefugio(id), getFelinosDeRefugio(id)])
    return { refugio, felinos }
  }, [id])

  if (cargando) return <p className="mensaje">Cargando...</p>
  if (error) return <p className="mensaje error">{error}</p>

  const { refugio, felinos } = datos

  async function manejarEliminar() {
    if (!window.confirm(`¿Seguro que querés eliminar el refugio ${refugio.nombre}?`)) return
    try {
      await eliminarRefugio(refugio._id)
      navigate("/refugios")
    } catch (e) {
      setErrorEliminar(e.message) // por ejemplo: "el refugio todavía tiene felinos"
    }
  }

  return (
    <>
      <article className="detalle">
        <img src={refugio.foto} alt={refugio.nombre} />
        <div>
          <h1>{refugio.nombre}</h1>
          <p>{refugio.descripcion}</p>

          {errorEliminar && <p className="aviso-error">{errorEliminar}</p>}

          <div className="acciones">
            <Link className="boton secundario" to="/refugios">
              Volver
            </Link>
            {puedeModificar(usuario, refugio) && (
              <>
                <Link className="boton" to={`/refugios/${refugio._id}/editar`}>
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

      <h2 className="subtitulo">Felinos de este refugio</h2>
      {felinos.length === 0 ? (
        <p className="mensaje">Este refugio todavía no tiene felinos.</p>
      ) : (
        <div className="grilla">
          {felinos.map((felino) => (
            <FelinoCard key={felino._id} felino={felino} />
          ))}
        </div>
      )}
    </>
  )
}
