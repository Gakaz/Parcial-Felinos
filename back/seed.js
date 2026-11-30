// Carga datos de ejemplo (3 refugios y 12 felinos). Se corre una sola vez: npm run seed
import { db, conectarDB, cerrarDB } from "./config/db.js"
import { datosAdmin } from "./config/admin.js"
import { asegurarAdmin } from "./services/usuarios.service.js"

await conectarDB()

// Los datos de ejemplo quedan a nombre del admin.
const admin = await asegurarAdmin(datosAdmin())
console.log(`Usuario admin listo: ${admin.email}`)

if ((await db.collection("refugios").countDocuments()) > 0) {
  console.log("Ya hay refugios cargados. No se hizo nada para no pisar tus datos.")
  await cerrarDB()
  process.exit(0)
}

const img = (semilla, ancho = 600, alto = 400) => `https://picsum.photos/seed/${semilla}/${ancho}/${alto}`
const wiki = (pagina) => `https://es.wikipedia.org/wiki/${pagina}`

const refugios = [
  { clave: "garras", nombre: "Refugio Garras y Bigotes", foto: img("garras", 400, 300), descripcion: "Rescatamos y damos en adopción gatos domésticos y felinos pequeños." },
  { clave: "selva", nombre: "Santuario Selva Viva", foto: img("selva", 400, 300), descripcion: "Santuario para felinos medianos y grandes rescatados de la caza furtiva." },
  { clave: "nieve", nombre: "Fundación Patitas de Nieve", foto: img("nieve", 400, 300), descripcion: "Cuidamos leopardos y panteras de montaña hasta encontrarles un hogar." },
]

const ids = {}
for (const { clave, ...refugio } of refugios) {
  const { insertedId } = await db.collection("refugios").insertOne({ ...refugio, creadoPor: admin._id, creadoEn: new Date() })
  ids[clave] = insertedId
}

const felinos = [
  ["Mochi", "Gato persa", 3, "domesticos", "garras", "Tranquilo y mimoso, le encanta dormir en el sillón.", "Gato_persa"],
  ["Thor", "Maine coon", 5, "domesticos", "garras", "Grandote y amistoso, se lleva bien con los chicos.", "Maine_coon"],
  ["Simba", "Serval", 4, "pequenos", "garras", "Ágil y curioso, necesita mucho espacio para saltar.", "Leptailurus_serval"],
  ["Luna", "Caracal", 2, "pequenos", "garras", "Famosa por sus orejas con mechones, muy juguetona.", "Caracal"],
  ["Tigrillo", "Ocelote", 6, "pequenos", "selva", "Manchas de joya y mirada atenta, de carácter independiente.", "Ocelote"],
  ["Sierra", "Lince ibérico", 7, "medianos", "selva", "Elegante y silencioso, ideal para un hogar con jardín grande.", "Lynx_pardinus"],
  ["Canela", "Puma", 5, "medianos", "selva", "Fuerte y atlético, busca un cuidador con experiencia.", "Puma_concolor"],
  ["Copo", "Leopardo de las nieves", 8, "leopardos", "nieve", "Su pelaje espeso lo protege del frío, es tímido pero cariñoso.", "Leopardo_de_las_nieves"],
  ["Sombra", "Pantera negra", 6, "leopardos", "nieve", "Pelaje oscuro brillante y mucha energía por las noches.", "Pantera_negra"],
  ["Rey", "León", 9, "grandes", "selva", "Melena imponente y carácter tranquilo, espera familia de adopción.", "Panthera_leo"],
  ["Shere", "Tigre de Bengala", 7, "grandes", "selva", "Rayas únicas y mucha personalidad, ama el agua.", "Tigre"],
  ["Yaguar", "Jaguar", 4, "grandes", "nieve", "Potente y reservado, necesita un espacio muy amplio.", "Panthera_onca"],
]

await db.collection("felinos").insertMany(
  felinos.map(([nombre, especie, edad, seccion, refugio, descripcion, pagina]) => ({
    nombre,
    especie,
    edad,
    descripcion,
    link: wiki(pagina),
    imagen: img(nombre.toLowerCase()),
    seccion,
    refugioId: ids[refugio],
    adoptado: false,
    creadoPor: admin._id,
    creadoEn: new Date(),
  }))
)

console.log(`Listo: ${refugios.length} refugios y ${felinos.length} felinos cargados.`)
await cerrarDB()
