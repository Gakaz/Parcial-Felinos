import { ObjectId } from "mongodb"
import { db } from "../config/db.js"
import { ErrorHTTP } from "../utils/errores.js"
import { exigirPermiso } from "../utils/permisos.js"

const felinos = db.collection("felinos")
const refugios = db.collection("refugios")

// Evita que caracteres especiales (como . o *) rompan la búsqueda por texto.
function escaparRegex(texto) {
  return String(texto).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// Comprueba que el refugio exista y devuelve su _id listo para guardar.
async function verificarRefugio(id) {
  const _id = new ObjectId(id)
  const refugio = await refugios.findOne({ _id })
  if (!refugio) throw new ErrorHTTP(400, "El refugio indicado no existe")
  return _id
}

// Filtros posibles por query string: ?seccion=grandes&especie=tigre&nombre=...&refugio=<id>&adoptado=false
export async function getFelinos(filtros = {}) {
  const filtro = {}
  if (filtros.seccion) filtro.seccion = String(filtros.seccion)
  if (filtros.especie) filtro.especie = { $regex: escaparRegex(filtros.especie), $options: "i" }
  if (filtros.nombre) filtro.nombre = { $regex: escaparRegex(filtros.nombre), $options: "i" }
  if (filtros.refugio) {
    if (!/^[0-9a-fA-F]{24}$/.test(String(filtros.refugio))) {
      throw new ErrorHTTP(400, "El filtro refugio no es un id válido")
    }
    filtro.refugioId = new ObjectId(String(filtros.refugio))
  }
  if (filtros.adoptado === "true" || filtros.adoptado === "false") {
    filtro.adoptado = filtros.adoptado === "true"
  }
  return felinos.find(filtro).sort({ nombre: 1 }).toArray()
}

export async function getFelinoPorId(id) {
  const felino = await felinos.findOne({ _id: new ObjectId(id) })
  if (!felino) throw new ErrorHTTP(404, "Felino no encontrado")
  return felino
}

// "usuario" es quien hace el pedido (viene del token). Queda guardado como dueño del felino.
export async function crearFelino(datos, usuario) {
  const nuevo = {
    ...datos,
    refugioId: await verificarRefugio(datos.refugioId),
    adoptado: datos.adoptado ?? false,
    creadoPor: new ObjectId(usuario.id),
    creadoEn: new Date(),
  }
  await felinos.insertOne(nuevo)
  return nuevo
}

// Sirve para PUT (todos los campos) y PATCH (solo algunos).
export async function actualizarFelino(id, datos, usuario) {
  const _id = new ObjectId(id)
  const existente = await felinos.findOne({ _id })
  if (!existente) throw new ErrorHTTP(404, "Felino no encontrado")
  exigirPermiso(usuario, existente, "modificar este felino")

  const cambios = { ...datos }
  if (Object.keys(cambios).length === 0) {
    throw new ErrorHTTP(400, "No se enviaron campos para actualizar")
  }
  if (cambios.refugioId) cambios.refugioId = await verificarRefugio(cambios.refugioId)

  return felinos.findOneAndUpdate({ _id }, { $set: cambios }, { returnDocument: "after" })
}

export async function eliminarFelino(id, usuario) {
  const _id = new ObjectId(id)
  const existente = await felinos.findOne({ _id })
  if (!existente) throw new ErrorHTTP(404, "Felino no encontrado")
  exigirPermiso(usuario, existente, "eliminar este felino")
  await felinos.deleteOne({ _id })
}
