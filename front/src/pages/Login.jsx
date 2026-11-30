import { useState } from "react"
import { Link, Navigate, useLocation } from "react-router-dom"
import { useSession } from "../hooks/useSession.js"
import { loginSchema } from "../schemas/usuarios.schema.js"
import { erroresDeZod } from "../utils/validacion.js"
import Campo from "../components/Campo.jsx"

export default function Login() {
  const { usuario, iniciarSesion } = useSession()
  const location = useLocation()
  const desde = location.state?.desde ?? "/" // a dónde volver después de loguearse

  const [valores, setValores] = useState({ email: "", password: "" })
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState("")
  const [enviando, setEnviando] = useState(false)

  // Si ya hay sesión iniciada, no tiene sentido mostrar el login.
  if (usuario) return <Navigate to={desde} replace />

  function manejarCambio(e) {
    setValores({ ...valores, [e.target.name]: e.target.value })
  }

  async function manejarSubmit(e) {
    e.preventDefault()
    setErrorGeneral("")

    // 1) Validación en el frontend
    const resultado = loginSchema.safeParse(valores)
    if (!resultado.success) {
      setErrores(erroresDeZod(resultado.error))
      return
    }
    setErrores({})

    // 2) Pedido al backend
    setEnviando(true)
    try {
      await iniciarSesion(resultado.data)
    } catch (error) {
      setErrorGeneral(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      <h1>Iniciar sesión</h1>
      {errorGeneral && <p className="aviso-error">{errorGeneral}</p>}
      <Campo etiqueta="Email" nombre="email" tipo="email" valor={valores.email} onChange={manejarCambio} error={errores.email} />
      <Campo
        etiqueta="Contraseña"
        nombre="password"
        tipo="password"
        valor={valores.password}
        onChange={manejarCambio}
        error={errores.password}
      />
      <button className="boton" type="submit" disabled={enviando}>
        {enviando ? "Ingresando..." : "Ingresar"}
      </button>
      <p className="suave">
        ¿No tenés cuenta? <Link to="/registro">Creala acá</Link>
      </p>
    </form>
  )
}
