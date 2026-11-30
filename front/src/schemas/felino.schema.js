import { z } from "zod"

// Validación del formulario de felinos (el backend valida lo mismo del otro lado).
export const felinoSchema = z.object({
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
  seccion: z.string("Elegí una sección").min(1, "Elegí una sección"),
  refugioId: z.string("Elegí un refugio").min(1, "Elegí un refugio"),
  adoptado: z.boolean(),
})
