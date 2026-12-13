import { verificarToken } from "../services/token.service.js"
import { buscarSesion } from "../services/usuarios.service.js"

// Exige un token JWT en el header:  Authorization: Bearer <token>
export async function validarToken(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? "").split(" ")
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ mensaje: "Falta el token de autenticación" })
  }
  let datos
  try {
    datos = verificarToken(token)
  } catch {
    return res.status(401).json({ mensaje: "Token inválido o vencido" })
  }
  // Miramos la base: si borraron al usuario o le cambiaron el rol, se aplica al instante
  const usuario = await buscarSesion(datos.id)
  if (!usuario) return res.status(401).json({ mensaje: "La cuenta ya no existe" })
  req.usuario = usuario // dejamos los datos del usuario en req
  next()
}

// Va después de validarToken: solo deja pasar a los administradores.
export function soloAdmin(req, res, next) {
  if (req.usuario.rol !== "admin") {
    return res.status(403).json({ mensaje: "Solo un administrador puede hacer esto" })
  }
  next()
}
