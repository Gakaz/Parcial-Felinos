import { Router } from "express"
import * as controller from "../controllers/usuarios.controller.js"
import { validarBody } from "../middlewares/validar.middleware.js"
import { validarToken } from "../middlewares/auth.middleware.js"
import { registroSchema, loginSchema } from "../schemas/usuario.schema.js"

const router = Router()

router.post("/", validarBody(registroSchema), controller.registrar) // registro
router.post("/login", validarBody(loginSchema), controller.login)
router.get("/me", validarToken, controller.perfil)

export default router
