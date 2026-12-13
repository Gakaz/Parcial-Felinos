import { pedir } from "./api.js"

export const registrarUsuario = (datos) => pedir("/usuarios", { metodo: "POST", body: datos })
export const loginUsuario = (datos) => pedir("/usuarios/login", { metodo: "POST", body: datos })

// Administración (solo admin)
export const getUsuarios = () => pedir("/usuarios")
export const getUsuario = (id) => pedir(`/usuarios/${id}`)
export const actualizarUsuario = (id, datos) => pedir(`/usuarios/${id}`, { metodo: "PATCH", body: datos })
export const eliminarUsuario = (id) => pedir(`/usuarios/${id}`, { metodo: "DELETE" })
