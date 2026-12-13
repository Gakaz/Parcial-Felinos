import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { getSecciones } from "../services/secciones.service.js"
import { useSession } from "../hooks/useSession.js"

export default function Navbar() {
  const { datos: secciones } = useDatos(getSecciones, [])
  const { usuario, cerrarSesion } = useSession()
  // abierto guarda si el menú hamburguesa está desplegado (true) o cerrado (false)
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <header className="navbar">
      <div className="navbar-contenido">
        <Link to="/" className="marca" onClick={cerrar}>
          <img src="/logo.svg" alt="" className="logo" />
          <span>Felinos en adopción</span>
        </Link>
        <button
          className="hamburguesa"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? "✕" : "☰"}
        </button>
      </div>

      {abierto && (
        <nav className="menu">
          <div className="menu-contenido">
            <NavLink to="/" end onClick={cerrar}>
              Inicio
            </NavLink>
            <NavLink to="/felinos" end onClick={cerrar}>
              Todos los felinos
            </NavLink>
            {secciones?.map((s) => (
              <NavLink key={s.slug} to={`/secciones/${s.slug}`} onClick={cerrar}>
                {s.nombre}
              </NavLink>
            ))}
            <NavLink to="/refugios" onClick={cerrar}>
              Refugios
            </NavLink>

            <div className="menu-sesion">
              {usuario ? (
                <>
                  <span>
                    Hola, {usuario.nombre}
                    {usuario.rol === "admin" ? " (admin)" : ""}
                  </span>
                  {usuario.rol === "admin" && (
                    <NavLink to="/admin" onClick={cerrar}>
                      Panel de administración
                    </NavLink>
                  )}
                  <NavLink to="/felinos/nuevo" onClick={cerrar}>
                    Agregar felino
                  </NavLink>
                  <NavLink to="/refugios/nuevo" onClick={cerrar}>
                    Agregar refugio
                  </NavLink>
                  <button
                    onClick={() => {
                      cerrarSesion()
                      cerrar()
                    }}
                  >
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={cerrar}>
                    Iniciar sesión
                  </NavLink>
                  <NavLink to="/registro" onClick={cerrar}>
                    Crear cuenta
                  </NavLink>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
