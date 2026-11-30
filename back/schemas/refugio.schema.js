import { z } from "zod"

export const refugioSchema = z.strictObject({
  nombre: z.string("El nombre es obligatorio").min(3, "El nombre debe tener al menos 3 caracteres"),
  foto: z.url("La foto debe ser una URL válida"),
  descripcion: z.string("La descripción es obligatoria").min(10, "La descripción debe tener al menos 10 caracteres"),
})
