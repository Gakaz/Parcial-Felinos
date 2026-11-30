import { Link } from "react-router-dom"

export default function NoEncontrada() {
  return (
    <section className="mensaje">
      <h1>Página no encontrada</h1>
      <p>La dirección que buscás no existe.</p>
      <Link className="boton" to="/">
        Ir al inicio
      </Link>
    </section>
  )
}
