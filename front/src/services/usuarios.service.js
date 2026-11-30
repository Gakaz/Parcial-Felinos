import { pedir } from "./api.js"

export const registrarUsuario = (datos) => pedir("/usuarios", { metodo: "POST", body: datos })
export const loginUsuario = (datos) => pedir("/usuarios/login", { metodo: "POST", body: datos })
