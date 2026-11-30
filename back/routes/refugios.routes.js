import { Router } from "express"
import * as controller from "../controllers/refugios.controller.js"
import { validarBody, validarId } from "../middlewares/validar.middleware.js"
import { validarToken } from "../middlewares/auth.middleware.js"
import { refugioSchema } from "../schemas/refugio.schema.js"

const router = Router()

router.get("/", controller.listar)
router.get("/:id", validarId, controller.obtener)
router.get("/:id/felinos", validarId, controller.listarFelinos)
router.post("/", validarToken, validarBody(refugioSchema), controller.crear)
router.put("/:id", validarId, validarToken, validarBody(refugioSchema), controller.reemplazar)
router.delete("/:id", validarId, validarToken, controller.eliminar)

export default router
