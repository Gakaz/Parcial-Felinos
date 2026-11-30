// Recibe un schema de zod y devuelve un middleware que valida req.body.
// Si hay errores responde 400 con la lista; si está todo bien, sigue.
export function validarBody(schema) {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body ?? {})
    if (!resultado.success) {
      const errores = resultado.error.issues.map((issue) => ({
        campo: issue.path.join("."),
        mensaje: issue.message,
      }))
      return res.status(400).json({ mensaje: "Datos inválidos", errores })
    }
    req.body = resultado.data // desde acá el body ya es el limpio y validado
    next()
  }
}

// Verifica que el :id de la URL tenga formato de ObjectId de Mongo (24 caracteres hexadecimales).
export function validarId(req, res, next) {
  if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
    return res.status(400).json({ mensaje: "El id no es válido" })
  }
  next()
}
