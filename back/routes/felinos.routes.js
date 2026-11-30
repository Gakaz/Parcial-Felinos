import { Router } from "express"
import * as controller from "../controllers/felinos.controller.js"
import { validarBody, validarId } from "../middlewares/validar.middleware.js"
import { validarToken } from "../middlewares/auth.middleware.js"
import { felinoSchema, felinoParcialSchema } from "../schemas/felino.schema.js"

const router = Router()

router.get("/", controller.listar)
router.get("/:id", validarId, controller.obtener)
router.post("/", validarToken, validarBody(felinoSchema), controller.crear)
router.put("/:id", validarId, validarToken, validarBody(felinoSchema), controller.actualizar)
router.patch("/:id", validarId, validarToken, validarBody(felinoParcialSchema), controller.actualizar)
router.delete("/:id", validarId, validarToken, controller.eliminar)

export default router
