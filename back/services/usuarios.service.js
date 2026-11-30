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
