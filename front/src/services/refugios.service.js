import { pedir } from "./api.js"

export const getRefugios = () => pedir("/refugios")
export const getRefugio = (id) => pedir(`/refugios/${id}`)
export const getFelinosDeRefugio = (id) => pedir(`/refugios/${id}/felinos`)
export const crearRefugio = (datos) => pedir("/refugios", { metodo: "POST", body: datos })
export const actualizarRefugio = (id, datos) => pedir(`/refugios/${id}`, { metodo: "PUT", body: datos })
export const eliminarRefugio = (id) => pedir(`/refugios/${id}`, { metodo: "DELETE" })
