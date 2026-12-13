import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"
import { db } from "../config/db.js"
import { ErrorHTTP } from "../utils/errores.js"
import { crearToken } from "./token.service.js"

const usuarios = db.collection("usuarios")

export async function registrarUsuario({ nombre, email, password }) {
  const hash = await bcrypt.hash(password, 10) // la contraseña real nunca se guarda
  // Todo el que se registra entra con rol "user". El rol admin solo se da desde el servidor.
  const nuevo = { nombre, email: email.toLowerCase(), password: hash, rol: "user", creadoEn: new Date() }
  try {
    await usuarios.insertOne(nuevo)
  } catch (error) {
    if (error.code === 11000) throw new ErrorHTTP(409, "Ese email ya está registrado")
    throw error
  }
  return { id: nuevo._id, nombre: nuevo.nombre, email: nuevo.email, rol: nuevo.rol }
}

export async function loginUsuario({ email, password }) {
  const usuario = await usuarios.findOne({ email: email.toLowerCase() })
  const ok = usuario && (await bcrypt.compare(password, usuario.password))
  if (!ok) throw new ErrorHTTP(401, "Email o contraseña incorrectos")
  return {
    token: crearToken(usuario),
    usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol ?? "user" },
  }
}

export async function obtenerPerfil(id) {
  const usuario = await usuarios.findOne({ _id: new ObjectId(id) }, { projection: { password: 0 } })
  if (!usuario) throw new ErrorHTTP(404, "Usuario no encontrado")
  return usuario
}

// Datos actuales del usuario del token (lo usa el middleware de autenticación)
export async function buscarSesion(id) {
  const usuario = await usuarios.findOne({ _id: new ObjectId(id) })
  if (!usuario) return null
  return { id: usuario._id.toString(), nombre: usuario.nombre, email: usuario.email, rol: usuario.rol ?? "user" }
}

// --- CRUD de usuarios (solo lo usa el admin) ---

export async function listarUsuarios() {
  // projection password: 0 = nunca devolvemos la contraseña, ni siquiera encriptada
  return usuarios.find({}, { projection: { password: 0 } }).sort({ nombre: 1 }).toArray()
}

export async function actualizarUsuario(id, datos, quienPide) {
  const cambios = { ...datos }
  if (Object.keys(cambios).length === 0) {
    throw new ErrorHTTP(400, "No se enviaron campos para actualizar")
  }
  // Evita que el admin se quite su propio rol y se quede afuera del panel
  if (id.toLowerCase() === quienPide.id && cambios.rol === "user") {
    throw new ErrorHTTP(400, "No podés quitarte tu propio rol de admin")
  }
  if (cambios.email) cambios.email = cambios.email.toLowerCase()

  let actualizado
  try {
    actualizado = await usuarios.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: cambios },
      { returnDocument: "after", projection: { password: 0 } }
    )
  } catch (error) {
    if (error.code === 11000) throw new ErrorHTTP(409, "Ese email ya está registrado")
    throw error
  }
  if (!actualizado) throw new ErrorHTTP(404, "Usuario no encontrado")
  return actualizado
}

export async function eliminarUsuario(id, quienPide) {
  if (id.toLowerCase() === quienPide.id) {
    throw new ErrorHTTP(400, "No podés eliminar tu propia cuenta")
  }
  const { deletedCount } = await usuarios.deleteOne({ _id: new ObjectId(id) })
  if (deletedCount === 0) throw new ErrorHTTP(404, "Usuario no encontrado")
}

// Crea el usuario admin. Si el email ya existe, solo se asegura de que tenga rol admin
// (no le cambia la contraseña).
export async function asegurarAdmin({ nombre, email, password }) {
  const emailNormalizado = email.toLowerCase()
  const existente = await usuarios.findOne({ email: emailNormalizado })
  if (existente) {
    if (existente.rol !== "admin") {
      await usuarios.updateOne({ _id: existente._id }, { $set: { rol: "admin" } })
    }
    return { ...existente, rol: "admin" }
  }
  const nuevo = {
    nombre,
    email: emailNormalizado,
    password: await bcrypt.hash(password, 10),
    rol: "admin",
    creadoEn: new Date(),
  }
  await usuarios.insertOne(nuevo)
  return nuevo
}
