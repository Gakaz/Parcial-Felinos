import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDatos } from "../hooks/useDatos.js"
import { getSecciones } from "../services/secciones.service.js"
import { getRefugios } from "../services/refugios.service.js"
import { crearFelino, actualizarFelino } from "../services/felinos.service.js"
import { felinoSchema } from "../schemas/felino.schema.js"
import { erroresDeZod, erroresDeBackend } from "../utils/validacion.js"
import Campo from "./Campo.jsx"

const VACIO = {
  nombre: "",
  especie: "",
  edad: "",
  descripcion: "",
  link: "",
  imagen: "",
  seccion: "",
  refugioId: "",
  adoptado: false,
}

// Pasa los datos de un felino de la API a los valores del formulario (solo los campos editables).
function aValores(felino) {
  if (!felino) return VACIO
  return {
    nombre: felino.nombre,
    especie: felino.especie,
    edad: String(felino.edad),
    descripcion: felino.descripcion,
    link: felino.link,
    imagen: felino.imagen,
    seccion: felino.seccion,
    refugioId: felino.refugioId,
    adoptado: felino.adoptado ?? false,
  }
}

// Sirve para crear (sin "felino") y para editar (con "felino").
export default function FelinoForm({ felino }) {
  const navigate = useNavigate()
  const editando = Boolean(felino)

  const [valores, setValores] = useState(() => aValores(felino))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState("")
  const [enviando, setEnviando] = useState(false)

  const { datos: secciones } = useDatos(getSecciones, [])
  const { datos: refugios } = useDatos(getRefugios, [])

  function manejarCambio(e) {
    const { name, value, type, checked } = e.target
    setValores({ ...valores, [name]: type === "checkbox" ? checked : value })
  }

  async function manejarSubmit(e) {
    e.preventDefault()
    setErrorGeneral("")

    // 1) Validación en el frontend (la edad se escribe como texto, así que la pasamos a número)
    const resultado = felinoSchema.safeParse({
      ...valores,
      edad: valores.edad === "" ? undefined : Number(valores.edad),
    })
    if (!resultado.success) {
      setErrores(erroresDeZod(resultado.error))
      return
    }
    setErrores({})

    // 2) Pedido al backend: POST si es nuevo, PUT si se edita
    setEnviando(true)
    try {
      const guardado = editando
        ? await actualizarFelino(felino._id, resultado.data)
        : await crearFelino(resultado.data)
      navigate(`/felinos/${guardado._id}`)
    } catch (error) {
      if (error.errores?.length) setErrores(erroresDeBackend(error.errores))
      else setErrorGeneral(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario ancho" onSubmit={manejarSubmit} noValidate>
      <h1>{editando ? "Editar felino" : "Agregar felino"}</h1>
      {errorGeneral && <p className="aviso-error">{errorGeneral}</p>}

      <Campo etiqueta="Nombre" nombre="nombre" valor={valores.nombre} onChange={manejarCambio} error={errores.nombre} />
      <Campo etiqueta="Especie" nombre="especie" valor={valores.especie} onChange={manejarCambio} error={errores.especie} />
      <Campo
        etiqueta="Edad (años)"
        nombre="edad"
        tipo="number"
        valor={valores.edad}
        onChange={manejarCambio}
        error={errores.edad}
      />
      <Campo
        como="textarea"
        etiqueta="Descripción"
        nombre="descripcion"
        valor={valores.descripcion}
        onChange={manejarCambio}
        error={errores.descripcion}
      />
      <Campo
        etiqueta="Link con más información"
        nombre="link"
        valor={valores.link}
        onChange={manejarCambio}
        error={errores.link}
        placeholder="https://..."
      />
      <Campo
        etiqueta="Link de la imagen"
        nombre="imagen"
        valor={valores.imagen}
        onChange={manejarCambio}
        error={errores.imagen}
        placeholder="https://..."
      />
      <Campo
        como="select"
        etiqueta="Sección"
        nombre="seccion"
        valor={valores.seccion}
        onChange={manejarCambio}
        error={errores.seccion}
      >
        <option value="">Elegí una sección</option>
        {secciones?.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.nombre}
          </option>
        ))}
      </Campo>
      <Campo
        como="select"
        etiqueta="Refugio"
        nombre="refugioId"
        valor={valores.refugioId}
        onChange={manejarCambio}
        error={errores.refugioId}
      >
        <option value="">Elegí un refugio</option>
        {refugios?.map((r) => (
          <option key={r._id} value={r._id}>
            {r.nombre}
          </option>
        ))}
      </Campo>

      <label className="check">
        <input type="checkbox" name="adoptado" checked={valores.adoptado} onChange={manejarCambio} />
        Ya fue adoptado
      </label>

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
