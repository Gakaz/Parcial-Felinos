// Datos del usuario administrador, tomados del archivo .env
export function datosAdmin() {
  const { ADMIN_NOMBRE, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Faltan ADMIN_EMAIL o ADMIN_PASSWORD en el archivo .env")
  }
  return { nombre: ADMIN_NOMBRE ?? "Administrador", email: ADMIN_EMAIL, password: ADMIN_PASSWORD }
}
