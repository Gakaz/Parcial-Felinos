// Error con código HTTP. Los services lo lanzan (throw) y el controller
// lo convierte en una respuesta con el status correcto.
export class ErrorHTTP extends Error {
  constructor(status, mensaje) {
    super(mensaje)
    this.status = status
  }
}

export function responderError(res, error) {
  if (error instanceof ErrorHTTP) {
    return res.status(error.status).json({ mensaje: error.message })
  }
  console.error(error)
  return res.status(500).json({ mensaje: "Error interno del servidor" })
}
