import { z } from "zod"

const password = z
  .string("La contraseña es obligatoria")
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .regex(/[A-Z]/, "La contraseña debe tener al menos una mayúscula")
  .regex(/[a-z]/, "La contraseña debe tener al menos una minúscula")
  .regex(/[0-9]/, "La contraseña debe tener al menos un número")

// strictObject: si el cliente manda un campo que no está acá (por ejemplo "rol"),
// la validación falla. Así nadie puede colar datos que el sistema no pidió.
export const registroSchema = z
  .strictObject({
    nombre: z.string("El nombre es obligatorio").min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.email("El email no es válido"),
    password,
    passwordConfirm: z.string("Tenés que confirmar la contraseña"),
  })
  .refine((datos) => datos.password === datos.passwordConfirm, {
    error: "Las contraseñas no coinciden",
    path: ["passwordConfirm"],
  })

export const loginSchema = z.strictObject({
  email: z.email("El email no es válido"),
  password: z.string("La contraseña es obligatoria").min(1, "La contraseña es obligatoria"),
})

// Para que el admin edite un usuario: todos los campos son opcionales (PATCH).
// La contraseña no está: el admin no puede cambiarla.
export const usuarioEdicionSchema = z
  .strictObject({
    nombre: z.string("El nombre es obligatorio").min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.email("El email no es válido"),
    rol: z.enum(["user", "admin"], "El rol debe ser user o admin"),
  })
  .partial()
