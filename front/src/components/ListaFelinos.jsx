import { useState } from "react"
import { useDatos } from "../hooks/useDatos.js"
import { getFelinos } from "../services/felinos.service.js"
import { getSecciones } from "../services/secciones.service.js"
import FelinoCard from "./FelinoCard.jsx"

// Muestra los felinos de una sección (o todos si no hay slug) con dos filtros: nombre y especie.
export default function ListaFelinos({ slug }) {
  const [nombre, setNombre] = useState("")
  const [especie, setEspecie] = useState("")

  const { datos: felinos, cargando, error } = useDatos(
    () => getFelinos({ seccion: slug, nombre, especie }),
    [slug, nombre, especie]
  )
  const { datos: secciones } = useDatos(getSecciones, [])

  const seccion = secciones?.find((s) => s.slug === slug)
  const titulo = slug ? (seccion?.nombre ?? "Sección") : "Todos los felinos"

  return (
    <section>
      <h1>{titulo}</h1>

      <div className="filtros">
        <label>
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Luna" />
        </label>
        <label>
          Especie
          <input value={especie} onChange={(e) => setEspecie(e.target.value)} placeholder="Ej: tigre" />
        </label>
      </div>

      {cargando && <p className="mensaje">Cargando...</p>}
      {error && <p className="mensaje error">{error}</p>}
      {!cargando && !error && felinos.length === 0 && (
        <p className="mensaje">No hay felinos que coincidan con la búsqueda.</p>
      )}
      {!cargando && !error && felinos.length > 0 && (
        <div className="grilla">
          {felinos.map((felino) => (
            <FelinoCard key={felino._id} felino={felino} />
          ))}
        </div>
      )}
    </section>
  )
}
