import { NavLink, Outlet } from "react-router-dom"

// Marco del BackOffice: pestañas arriba y, abajo, la página elegida (Outlet).
export default function AdminLayout() {
  return (
    <>
      <h1>Panel de administración</h1>
      <nav className="pestanias">
        <NavLink to="/admin/usuarios">Usuarios</NavLink>
        <NavLink to="/admin/refugios">Refugios</NavLink>
        <NavLink to="/admin/felinos">Felinos</NavLink>
      </nav>
      <Outlet />
    </>
  )
}
