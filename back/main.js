import express from "express"
import cors from "cors"
import { conectarDB } from "./config/db.js"
import usuariosRoutes from "./routes/usuarios.routes.js"
import refugiosRoutes from "./routes/refugios.routes.js"
import felinosRoutes from "./routes/felinos.routes.js"
import seccionesRoutes from "./routes/secciones.routes.js"

if (!process.env.JWT_SECRET) {
  console.error("Falta JWT_SECRET en el archivo .env")
  process.exit(1)
}

const PORT = process.env.PORT ?? 3333
const app = express()

app.use(cors())          // permite que el frontend (otro puerto) llame a esta API
app.use(express.json())  // convierte el body JSON en req.body

app.use("/api/usuarios", usuariosRoutes)
app.use("/api/refugios", refugiosRoutes)
app.use("/api/felinos", felinosRoutes)
app.use("/api/secciones", seccionesRoutes)

// Ruta que no existe
app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" })
})

// JSON mal escrito en el body u otros errores no previstos
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ mensaje: "El JSON enviado no es válido" })
  }
  console.error(error)
  res.status(500).json({ mensaje: "Error interno del servidor" })
})

try {
  await conectarDB()
  console.log("Conectado a MongoDB")
  app.listen(PORT, () => console.log(`API funcionando en http://localhost:${PORT}`))
} catch (error) {
  console.error("No se pudo conectar a MongoDB:", error.message)
  process.exit(1)
}
