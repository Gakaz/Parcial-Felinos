import * as felinosService from "../services/felinos.service.js"
import { responderError } from "../utils/errores.js"

export async function listar(req, res) {
  try {
    res.status(200).json(await felinosService.getFelinos(req.query))
  } catch (error) {
    responderError(res, error)
  }
}

export async function obtener(req, res) {
  try {
    res.status(200).json(await felinosService.getFelinoPorId(req.params.id))
  } catch (error) {
    responderError(res, error)
  }
}

export async function crear(req, res) {
  try {
    res.status(201).json(await felinosService.crearFelino(req.body, req.usuario))
  } catch (error) {
    responderError(res, error)
  }
}

export async function actualizar(req, res) {
  try {
    res.status(200).json(await felinosService.actualizarFelino(req.params.id, req.body, req.usuario))
  } catch (error) {
    responderError(res, error)
  }
}

export async function eliminar(req, res) {
  try {
    await felinosService.eliminarFelino(req.params.id, req.usuario)
    res.status(200).json({ mensaje: "Felino eliminado" })
  } catch (error) {
    responderError(res, error)
  }
}
