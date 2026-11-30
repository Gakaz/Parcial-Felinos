import { verificarToken } from "../services/token.service.js"

// Exige un token JWT en el header:  Authorization: Bearer <token>
export function validarToken(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? "").split(" ")
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ mensaje: "Falta el token de autenticación" })
  }
  try {
    req.usuario = verificarToken(token) // dejamos los datos del usuario en req
    next()
  } catch {
    res.status(401).json({ mensaje: "Token inválido o vencido" })
  }
}
