import { pedir } from "./api.js"

export const getSecciones = () => pedir("/secciones")
