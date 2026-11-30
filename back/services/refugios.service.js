import { ObjectId } from "mongodb"
import { db } from "../config/db.js"
import { ErrorHTTP } from "../utils/errores.js"
import { exigirPermiso } from "../utils/permisos.js"

const refugios = db.collection("refugios")
const felinos = db.collection("felinos")

export async function getRefugios() {
  return refugios.find().sort({ nombre: 1 }).toArray()
}

export async function getRefugioPorId(id) {
  const refugio = await refugios.findOne({ _id: new ObjectId(id) })
  if (!refugio) throw new ErrorHTTP(404, "Refugio no encontrado")
  return refugio
}

export async function crearRefugio(datos, usuario) {
  const nuevo = { ...datos, creadoPor: new ObjectId(usuario.id), creadoEn: new Date() }
  await refugios.insertOne(nuevo)
  return nuevo
}

export async function reemplazarRefugio(id, datos, usuario) {
  const _id = new ObjectId(id)
  const existente = await refugios.findOne({ _id })
  if (!existente) throw new ErrorHTTP(404, "Refugio no encontrado")
  exigirPermiso(usuario, existente, "modificar este refugio")
  return refugios.findOneAndUpdate({ _id }, { $set: datos }, { returnDocument: "after" })
}

export async function eliminarRefugio(id, usuario) {
  const _id = new ObjectId(id)
  const existente = await refugios.findOne({ _id })
  if (!existente) throw new ErrorHTTP(404, "Refugio no encontrado")
  exigirPermiso(usuario, existente, "eliminar este refugio")
  // Un refugio con felinos no se puede borrar: quedarían felinos sin refugio.
  const cantidad = await felinos.countDocuments({ refugioId: _id })
  if (cantidad > 0) {
    throw new ErrorHTTP(409, "No se puede eliminar: el refugio todavía tiene felinos")
  }
  await refugios.deleteOne({ _id })
}
