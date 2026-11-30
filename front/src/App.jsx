import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./pages/Home.jsx"
import Felinos from "./pages/Felinos.jsx"
import FelinoDetalle from "./pages/FelinoDetalle.jsx"
import FelinoFormulario from "./pages/FelinoFormulario.jsx"
import RutaProtegida from "./components/RutaProtegida.jsx"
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
              <RutaProtegida>
                <FelinoFormulario />
              </RutaProtegida>
            }
          />
          <Route
            path="/felinos/:id/editar"
            element={
              <RutaProtegida>
                <FelinoFormulario />
              </RutaProtegida>
            }
          />
          <Route path="/felinos/:id" element={<FelinoDetalle />} />
          <Route path="/refugios" element={<Refugios />} />
          <Route
            path="/refugios/nuevo"
            element={
              <RutaProtegida>
                <RefugioFormulario />
              </RutaProtegida>
            }
          />
          <Route
            path="/refugios/:id/editar"
            element={
              <RutaProtegida>
                <RefugioFormulario />
              </RutaProtegida>
            }
          />
          <Route path="/refugios/:id" element={<RefugioDetalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
