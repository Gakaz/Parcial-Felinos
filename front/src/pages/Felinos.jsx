import { useParams } from "react-router-dom"
import ListaFelinos from "../components/ListaFelinos.jsx"

// Sirve para dos rutas: /felinos (todos) y /secciones/:slug (una sección).
export default function Felinos() {
  const { slug } = useParams()
  // key hace que al cambiar de sección se reinicien los filtros.
  return <ListaFelinos key={slug ?? "todos"} slug={slug} />
}
