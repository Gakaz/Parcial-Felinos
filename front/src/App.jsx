import { Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./pages/Home.jsx"
import Felinos from "./pages/Felinos.jsx"
import FelinoDetalle from "./pages/FelinoDetalle.jsx"
import FelinoFormulario from "./pages/FelinoFormulario.jsx"
import PrivateRoute from "./components/PrivateRoute.jsx"
import AdminLayout from "./pages/admin/AdminLayout.jsx"
import AdminUsuarios from "./pages/admin/AdminUsuarios.jsx"
import AdminUsuarioFormulario from "./pages/admin/AdminUsuarioFormulario.jsx"
import AdminRefugios from "./pages/admin/AdminRefugios.jsx"
import AdminFelinos from "./pages/admin/AdminFelinos.jsx"
import Refugios from "./pages/Refugios.jsx"
import RefugioDetalle from "./pages/RefugioDetalle.jsx"
import RefugioFormulario from "./pages/RefugioFormulario.jsx"
import Login from "./pages/Login.jsx"
import Registro from "./pages/Registro.jsx"
import NoEncontrada from "./pages/NoEncontrada.jsx"

export default function App() {
  return (
    <>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/felinos" element={<Felinos />} />
          <Route path="/secciones/:slug" element={<Felinos />} />
          <Route
            path="/felinos/nuevo"
            element={
              <PrivateRoute>
                <FelinoFormulario />
              </PrivateRoute>
            }
          />
          <Route
            path="/felinos/:id/editar"
            element={
              <PrivateRoute>
                <FelinoFormulario />
              </PrivateRoute>
            }
          />
          <Route path="/felinos/:id" element={<FelinoDetalle />} />
          <Route path="/refugios" element={<Refugios />} />
          <Route
            path="/refugios/nuevo"
            element={
              <PrivateRoute>
                <RefugioFormulario />
              </PrivateRoute>
            }
          />
          <Route
            path="/refugios/:id/editar"
            element={
              <PrivateRoute>
                <RefugioFormulario />
              </PrivateRoute>
            }
          />
          <Route path="/refugios/:id" element={<RefugioDetalle />} />
          {/* BackOffice: solo administradores */}
          <Route
            path="/admin"
            element={
              <PrivateRoute soloAdmin>
                <AdminLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<Navigate to="usuarios" replace />} />
            <Route path="usuarios" element={<AdminUsuarios />} />
            <Route path="usuarios/nuevo" element={<AdminUsuarioFormulario />} />
            <Route path="usuarios/:id/editar" element={<AdminUsuarioFormulario />} />
            <Route path="refugios" element={<AdminRefugios />} />
            <Route path="felinos" element={<AdminFelinos />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
