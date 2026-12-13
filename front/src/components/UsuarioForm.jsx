import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSession } from "../hooks/useSession.js"
import { registrarUsuario, actualizarUsuario } from "../services/usuarios.service.js"
import { registroSchema, usuarioEdicionSchema } from "../schemas/usuarios.schema.js"
import { erroresDeZod, erroresDeBackend } from "../utils/validacion.js"
import Campo from "./Campo.jsx"

// Sirve para crear (sin "usuario") y para editar (con "usuario").
export default function UsuarioForm({ usuario }) {
  const navigate = useNavigate()
  const { usuario: yo } = useSession()
  const editando = Boolean(usuario)

  const [valores, setValores] = useState(() =>
    editando
      ? { nombre: usuario.nombre, email: usuario.email, rol: usuario.rol ?? "user" }
      : { nombre: "", email: "", password: "", passwordConfirm: "" }
  )
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState("")
  const [enviando, setEnviando] = useState(false)

  const manejarCambio = (e) => setValores({ ...valores, [e.target.name]: e.target.value })

  async function manejarSubmit(e) {
    e.preventDefault()
    setErrorGeneral("")

    const resultado = (editando ? usuarioEdicionSchema : registroSchema).safeParse(valores)
    if (!resultado.success) {
      setErrores(erroresDeZod(resultado.error))
      return
    }
    setErrores({})

    setEnviando(true)
    try {
      if (editando) await actualizarUsuario(usuario._id, resultado.data)
      else await registrarUsuario(resultado.data)
      navigate("/admin/usuarios")
    } catch (error) {
      if (error.errores?.length) setErrores(erroresDeBackend(error.errores))
      else setErrorGeneral(error.message)
    } finally {
      setEnviando(false)
    }
  }

  const campo = (nombre, etiqueta, tipo = "text") => (
    <Campo etiqueta={etiqueta} nombre={nombre} tipo={tipo} valor={valores[nombre]} onChange={manejarCambio} error={errores[nombre]} />
  )

  return (
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      <h2>{editando ? "Editar usuario" : "Agregar usuario"}</h2>
      {errorGeneral && <p className="aviso-error">{errorGeneral}</p>}

      {campo("nombre", "Nombre")}
      {campo("email", "Email", "email")}
      {editando ? (
        <Campo
          como="select"
          etiqueta="Rol"
          nombre="rol"
          valor={valores.rol}
          onChange={manejarCambio}
          error={errores.rol}
          disabled={usuario._id === yo.id} // no se puede quitar su propio rol
        >
          <option value="user">Usuario</option>
          <option value="admin">Administrador</option>
        </Campo>
      ) : (
        <>
          {campo("password", "Contraseña", "password")}
          {campo("passwordConfirm", "Repetir contraseña", "password")}
          <p className="suave">Se crea con rol usuario. Para hacerlo administrador, editalo después.</p>
        </>
      )}

      <div className="acciones">
        <button className="boton" type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : "Guardar"}
        </button>
        <button className="boton secundario" type="button" onClick={() => navigate("/admin/usuarios")}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
