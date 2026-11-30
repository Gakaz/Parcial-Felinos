// Crea el usuario administrador (o le da rol admin si el email ya existe). Se corre con: npm run admin
import { conectarDB, cerrarDB } from "./config/db.js"
import { datosAdmin } from "./config/admin.js"
import { asegurarAdmin } from "./services/usuarios.service.js"

await conectarDB()
const admin = await asegurarAdmin(datosAdmin())
console.log(`Usuario admin listo: ${admin.email}`)
await cerrarDB()
