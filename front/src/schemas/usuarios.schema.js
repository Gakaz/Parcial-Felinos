import { z } from "zod"

// Mismas reglas que en el backend: se valida en los dos lados.
const password = z
  .string("La contraseña es obligatoria")
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .regex(/[A-Z]/, "La contraseña debe tener al menos una mayúscula")
  .regex(/[a-z]/, "La contraseña debe tener al menos una minúscula")
  .regex(/[0-9]/, "La contraseña debe tener al menos un número")

export const registroSchema = z
  .object({
    nombre: z.string("El nombre es obligatorio").min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.email("El email no es válido"),
    password,
    passwordConfirm: z.string("Tenés que confirmar la contraseña"),
  })
  .refine((datos) => datos.password === datos.passwordConfirm, {
    error: "Las contraseñas no coinciden",
    path: ["passwordConfirm"],
  })

export const loginSchema = z.object({
  email: z.email("El email no es válido"),
  password: z.string("La contraseña es obligatoria").min(1, "La contraseña es obligatoria"),
})

// Edición de un usuario desde el panel (la contraseña no se puede cambiar)
export const usuarioEdicionSchema = z.object({
  nombre: z.string("El nombre es obligatorio").min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z.email("El email no es válido"),
  rol: z.enum(["user", "admin"], "El rol debe ser user o admin"),
})
