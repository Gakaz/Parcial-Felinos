import { Link } from "react-router-dom"

// Tarjeta de un refugio. Recibe el refugio por props.
export default function RefugioCard({ refugio }) {
  return (
    <article className="tarjeta">
      <img src={refugio.foto} alt={refugio.nombre} />
      <div className="tarjeta-cuerpo">
        <h3>{refugio.nombre}</h3>
        <p className="suave recorte">{refugio.descripcion}</p>
        <Link className="boton" to={`/refugios/${refugio._id}`}>
          Ver refugio
        </Link>
      </div>
    </article>
  )
}
