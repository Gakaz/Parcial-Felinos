import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <Link to="/" className="marca">
          <img src="/logo.svg" alt="" className="logo" />
          <span>Felinos en adopción</span>
        </Link>
        <p>Proyecto del Parcial 2 de Aplicaciones Híbridas · Tecnicatura Superior en Diseño y Programación Web</p>
        <p>© 2026 Felinos en adopción</p>
      </div>
    </footer>
  )
}
