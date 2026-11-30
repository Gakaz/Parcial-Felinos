import { Link } from "react-router-dom"

// Tarjeta de un felino. Recibe el felino por props.
export default function FelinoCard({ felino }) {
  return (
    <article className="tarjeta">
      <img src={felino.imagen} alt={felino.nombre} />
      <div className="tarjeta-cuerpo">
        <h3>{felino.nombre}</h3>
        <p className="suave">
          {felino.especie} · {felino.edad} {felino.edad === 1 ? "año" : "años"}
        </p>
        {felino.adoptado ? (
          <span className="etiqueta adoptado">Adoptado</span>
        ) : (
          <span className="etiqueta">En adopción</span>
        )}
        <Link className="boton" to={`/felinos/${felino._id}`}>
          Ver más
        </Link>
      </div>
    </article>
  )
}
