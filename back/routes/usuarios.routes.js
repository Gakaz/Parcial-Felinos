import { Router } from "express"
import * as controller from "../controllers/usuarios.controller.js"
import { validarBody, validarId } from "../middlewares/validar.middleware.js"
import { validarToken, soloAdmin } from "../middlewares/auth.middleware.js"
import { registroSchema, loginSchema, usuarioEdicionSchema } from "../schemas/usuario.schema.js"

const router = Router()

router.post("/", validarBody(registroSchema), controller.registrar) // registro
router.post("/login", validarBody(loginSchema), controller.login)
router.get("/me", validarToken, controller.perfil) // va antes de "/:id"

// Administración de usuarios: hace falta estar logueado y ser admin
router.get("/", validarToken, soloAdmin, controller.listar)
router.get("/:id", validarId, validarToken, soloAdmin, controller.obtener)
router.patch("/:id", validarId, validarToken, soloAdmin, validarBody(usuarioEdicionSchema), controller.actualizar)
router.delete("/:id", validarId, validarToken, soloAdmin, controller.eliminar)

export default router
