import { MongoClient } from "mongodb"

if (!process.env.MONGO_URI || !process.env.DB_NAME) {
  throw new Error("Faltan MONGO_URI o DB_NAME en el archivo .env")
}

// Cliente nativo de MongoDB (el "driver"). Se conecta al cluster de Atlas.
const client = new MongoClient(process.env.MONGO_URI)

// "db" es la base de datos donde viven las colecciones: usuarios, refugios y felinos.
export const db = client.db(process.env.DB_NAME)

export async function conectarDB() {
  await client.connect()
  await db.command({ ping: 1 }) // prueba rápida de que la conexión funciona
  // Índice único: Mongo mismo impide dos usuarios con el mismo email.
  await db.collection("usuarios").createIndex({ email: 1 }, { unique: true })
}

export async function cerrarDB() {
  await client.close()
}
