import { useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { useSession } from "../hooks/useSession.js"
import { registroSchema } from "../schemas/usuarios.schema.js"
import { registrarUsuario } from "../services/usuarios.service.js"
import { erroresDeZod, erroresDeBackend } from "../utils/validacion.js"
import Campo from "../components/Campo.jsx"

export default function Registro() {
  const { usuario, iniciarSesion } = useSession()

  const [valores, setValores] = useState({ nombre: "", email: "", password: "", passwordConfirm: "" })
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState("")
  const [enviando, setEnviando] = useState(false)

  if (usuario) return <Navigate to="/" replace />

  function manejarCambio(e) {
    setValores({ ...valores, [e.target.name]: e.target.value })
  }

  async function manejarSubmit(e) {
    e.preventDefault()
    setErrorGeneral("")

    // 1) Validación en el frontend
    const resultado = registroSchema.safeParse(valores)
    if (!resultado.success) {
      setErrores(erroresDeZod(resultado.error))
      return
    }
    setErrores({})

    // 2) Crear la cuenta y después iniciar sesión con los mismos datos
    setEnviando(true)
    try {
      await registrarUsuario(resultado.data)
      await iniciarSesion({ email: resultado.data.email, password: resultado.data.password })
    } catch (error) {
      if (error.errores?.length) setErrores(erroresDeBackend(error.errores))
      else setErrorGeneral(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      <h1>Crear cuenta</h1>
      {errorGeneral && <p className="aviso-error">{errorGeneral}</p>}
      <Campo etiqueta="Nombre" nombre="nombre" valor={valores.nombre} onChange={manejarCambio} error={errores.nombre} />
      <Campo etiqueta="Email" nombre="email" tipo="email" valor={valores.email} onChange={manejarCambio} error={errores.email} />
      <Campo
        etiqueta="Contraseña"
        nombre="password"
        tipo="password"
        valor={valores.password}
        onChange={manejarCambio}
        error={errores.password}
      />
      <Campo
        etiqueta="Repetir contraseña"
        nombre="passwordConfirm"
        tipo="password"
        valor={valores.passwordConfirm}
        onChange={manejarCambio}
        error={errores.passwordConfirm}
      />
      <button className="boton" type="submit" disabled={enviando}>
        {enviando ? "Creando cuenta..." : "Crear cuenta"}
      </button>
      <p className="suave">
        ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
      </p>
    </form>
  )
}
