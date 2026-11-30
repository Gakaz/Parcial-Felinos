import jwt from "jsonwebtoken"

export function crearToken(usuario) {
  return jwt.sign(
    {
      id: usuario._id.toString(),
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol ?? "user",
    },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  )
}

export function verificarToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}
