import { Router } from "express"
import { SECCIONES } from "../config/secciones.js"

const router = Router()

router.get("/", (req, res) => res.status(200).json(SECCIONES))

export default router
