import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { crearRefugio, actualizarRefugio } from "../services/refugios.service.js"
import { refugioSchema } from "../schemas/refugio.schema.js"
import { erroresDeZod, erroresDeBackend } from "../utils/validacion.js"
import Campo from "./Campo.jsx"

// Sirve para crear (sin "refugio") y para editar (con "refugio").
export default function RefugioForm({ refugio }) {
  const navigate = useNavigate()
  const editando = Boolean(refugio)

  const [valores, setValores] = useState(() => ({
    nombre: refugio?.nombre ?? "",
    foto: refugio?.foto ?? "",
    descripcion: refugio?.descripcion ?? "",
  }))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState("")
  const [enviando, setEnviando] = useState(false)

  function manejarCambio(e) {
    setValores({ ...valores, [e.target.name]: e.target.value })
  }

  async function manejarSubmit(e) {
    e.preventDefault()
    setErrorGeneral("")

    // 1) Validación en el frontend
    const resultado = refugioSchema.safeParse(valores)
    if (!resultado.success) {
      setErrores(erroresDeZod(resultado.error))
      return
    }
    setErrores({})

    // 2) Pedido al backend: POST si es nuevo, PUT si se edita
    setEnviando(true)
    try {
      const guardado = editando
        ? await actualizarRefugio(refugio._id, resultado.data)
        : await crearRefugio(resultado.data)
      navigate(`/refugios/${guardado._id}`)
    } catch (error) {
      if (error.errores?.length) setErrores(erroresDeBackend(error.errores))
      else setErrorGeneral(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      <h1>{editando ? "Editar refugio" : "Agregar refugio"}</h1>
      {errorGeneral && <p className="aviso-error">{errorGeneral}</p>}

      <Campo etiqueta="Nombre" nombre="nombre" valor={valores.nombre} onChange={manejarCambio} error={errores.nombre} />
      <Campo
        etiqueta="Link de la foto"
        nombre="foto"
        valor={valores.foto}
        onChange={manejarCambio}
        error={errores.foto}
        placeholder="https://..."
      />
      <Campo
        como="textarea"
        etiqueta="Descripción"
        nombre="descripcion"
        valor={valores.descripcion}
        onChange={manejarCambio}
        error={errores.descripcion}
      />

      <div className="acciones">
        <button className="boton" type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : "Guardar"}
        </button>
        <button className="boton secundario" type="button" onClick={() => navigate(-1)}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
