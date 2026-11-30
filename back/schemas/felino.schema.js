import { z } from "zod"
import { SLUGS_SECCIONES } from "../config/secciones.js"

export const felinoSchema = z.strictObject({
  nombre: z.string("El nombre es obligatorio").min(2, "El nombre debe tener al menos 2 caracteres"),
  especie: z.string("La especie es obligatoria").min(3, "La especie debe tener al menos 3 caracteres"),
  edad: z
    .number("La edad debe ser un número")
    .int("La edad debe ser un número entero")
    .min(0, "La edad no puede ser negativa")
    .max(40, "La edad no es realista"),
  descripcion: z.string("La descripción es obligatoria").min(10, "La descripción debe tener al menos 10 caracteres"),
  link: z.url("El link debe ser una URL válida"),
  imagen: z.url("La imagen debe ser una URL válida"),
  seccion: z.enum(SLUGS_SECCIONES, "La sección no es válida"),
  refugioId: z.string("El refugio es obligatorio").regex(/^[0-9a-fA-F]{24}$/, "El refugio no es válido"),
  adoptado: z.boolean("adoptado debe ser true o false").optional(),
})

// Para PATCH: los mismos campos pero todos opcionales (se manda solo lo que cambia).
export const felinoParcialSchema = felinoSchema.partial()
