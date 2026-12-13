import * as usuariosService from "../services/usuarios.service.js"
import { responderError } from "../utils/errores.js"

export async function registrar(req, res) {
  try {
    const { passwordConfirm, ...datos } = req.body // passwordConfirm solo sirve para validar
    const usuario = await usuariosService.registrarUsuario(datos)
    res.status(201).json(usuario)
  } catch (error) {
    responderError(res, error)
  }
}

export async function login(req, res) {
  try {
    const resultado = await usuariosService.loginUsuario(req.body)
    res.status(200).json(resultado)
  } catch (error) {
    responderError(res, error)
  }
}

export async function perfil(req, res) {
  try {
    const usuario = await usuariosService.obtenerPerfil(req.usuario.id)
    res.status(200).json(usuario)
  } catch (error) {
    responderError(res, error)
  }
}

export async function listar(req, res) {
  try {
    res.status(200).json(await usuariosService.listarUsuarios())
  } catch (error) {
    responderError(res, error)
  }
}

export async function obtener(req, res) {
  try {
    res.status(200).json(await usuariosService.obtenerPerfil(req.params.id))
  } catch (error) {
    responderError(res, error)
  }
}

export async function actualizar(req, res) {
  try {
    res.status(200).json(await usuariosService.actualizarUsuario(req.params.id, req.body, req.usuario))
  } catch (error) {
    responderError(res, error)
  }
}

export async function eliminar(req, res) {
  try {
    await usuariosService.eliminarUsuario(req.params.id, req.usuario)
    res.status(200).json({ mensaje: "Usuario eliminado" })
  } catch (error) {
    responderError(res, error)
  }
}
