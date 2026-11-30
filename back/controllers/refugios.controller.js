import * as refugiosService from "../services/refugios.service.js"
import * as felinosService from "../services/felinos.service.js"
import { responderError } from "../utils/errores.js"

export async function listar(req, res) {
  try {
    res.status(200).json(await refugiosService.getRefugios())
  } catch (error) {
    responderError(res, error)
  }
}

export async function obtener(req, res) {
  try {
    res.status(200).json(await refugiosService.getRefugioPorId(req.params.id))
  } catch (error) {
    responderError(res, error)
  }
}

// GET /api/refugios/:id/felinos -> los felinos de un refugio en particular
export async function listarFelinos(req, res) {
  try {
    await refugiosService.getRefugioPorId(req.params.id) // si no existe, responde 404
    const lista = await felinosService.getFelinos({ ...req.query, refugio: req.params.id })
    res.status(200).json(lista)
  } catch (error) {
    responderError(res, error)
  }
}

export async function crear(req, res) {
  try {
    res.status(201).json(await refugiosService.crearRefugio(req.body, req.usuario))
  } catch (error) {
    responderError(res, error)
  }
}

export async function reemplazar(req, res) {
  try {
    res.status(200).json(await refugiosService.reemplazarRefugio(req.params.id, req.body, req.usuario))
  } catch (error) {
    responderError(res, error)
  }
}

export async function eliminar(req, res) {
  try {
    await refugiosService.eliminarRefugio(req.params.id, req.usuario)
    res.status(200).json({ mensaje: "Refugio eliminado" })
  } catch (error) {
    responderError(res, error)
  }
}
