// Las 5 secciones del sitio. "slug" es lo que se guarda en la base de datos
// y viaja por la URL; "nombre" es lo que lee la persona en pantalla.
export const SECCIONES = [
  { slug: "domesticos", nombre: "Gatos domésticos" },
  { slug: "pequenos", nombre: "Felinos pequeños" },
  { slug: "medianos", nombre: "Linces y pumas" },
  { slug: "leopardos", nombre: "Leopardos y panteras" },
  { slug: "grandes", nombre: "Grandes felinos" },
]

export const SLUGS_SECCIONES = SECCIONES.map((s) => s.slug)
