# 🐾 Felinos en adopción

Proyecto fullstack **MERN** (MongoDB, Express, React y Node.js) para el **Final de Aplicaciones Híbridas**, que continúa el Parcial 2 (Tecnicatura Superior en Diseño y Programación Web, Da Vinci, 2026). Con el mismo backend se cubren también las consignas del **Parcial 1**.

**Alumno:** Mateo Bordiola

## Proyecto publicado (Render)

- **Web:** https://felinos-web-bordiola.onrender.com
- **API:** https://felinos-api-bordiola.onrender.com/api

Es el plan gratuito: si la API estuvo un rato sin uso, la primera carga puede tardar alrededor de un minuto.

## De qué trata

Es un sitio de adopción de felinos, desde gatos domésticos hasta leopardos de las nieves (los felinos salvajes son de fantasía). Los refugios cargan felinos, y cualquier persona puede explorarlos por sección, filtrarlos y ver el detalle.

- Los felinos se organizan en **5 secciones**: Gatos domésticos, Felinos pequeños, Linces y pumas, Leopardos y panteras, y Grandes felinos.
- Cada felino pertenece a un **refugio**. Un refugio puede tener muchos felinos o ninguno.
- Quien no tiene cuenta solo puede mirar. Con cuenta se pueden crear felinos y refugios, y se pueden editar o eliminar los propios. El **admin** puede modificar cualquiera.

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Backend | Node.js, Express 5, driver nativo de MongoDB, bcrypt, jsonwebtoken, zod, cors (ECMAScript modules) |
| Frontend | React, Vite, react-router-dom, zod |
| Base de datos | MongoDB Atlas, base `AH20232CP1` |

## Requisitos

- Node.js 22 o superior (se probó con Node 26 y npm 12)
- Una base de datos MongoDB (por ejemplo, un cluster gratuito de MongoDB Atlas)
- Los archivos `.env` entregados aparte (ver más abajo)

## Cómo levantar el proyecto

El proyecto tiene dos carpetas, `back` y `front`, que se levantan por separado y al mismo tiempo (dos terminales).

### 1. Backend (puerto 3333)

```
cd back
npm install
```

Colocar el archivo `.env` entregado aparte dentro de la carpeta `back` (si no lo tenés, copiá `.env.example` como `.env` y completá los datos).

Cargar datos de ejemplo y crear el usuario admin (una sola vez):

```
npm run seed
```

Iniciar el servidor:

```
npm run dev
```

Tiene que mostrar `Conectado a MongoDB` y `API funcionando en http://localhost:3333`.

> Si tu versión de npm bloquea la instalación de `bcrypt` con un aviso de `install-scripts`, autorizalo con `npm install-scripts approve bcrypt`.

### 2. Frontend (puerto 5173)

En otra terminal:

```
cd front
npm install
npm run dev
```

Abrir http://localhost:5173. Por defecto el frontend le pide los datos a `http://localhost:3333/api`. Si el backend está en otra dirección, se puede cambiar con la variable `VITE_API_URL` en un archivo `.env` dentro de `front` (ver `front/.env.example`).

## Variables de entorno (`back/.env`)

| Variable | Qué es |
|---|---|
| `PORT` | Puerto del servidor (3333) |
| `MONGO_URI` | Cadena de conexión de MongoDB |
| `DB_NAME` | Nombre de la base de datos (`AH20232CP1`) |
| `JWT_SECRET` | Frase secreta con la que se firman los tokens |
| `ADMIN_NOMBRE`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Datos del usuario administrador |

## Usuario administrador y roles

Las credenciales del admin están en el archivo `.env` entregado aparte (variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`). El admin se crea con `npm run seed` o, si ya hay datos cargados, con `npm run admin`.

| Rol | Qué puede hacer |
|---|---|
| Sin cuenta | Ver secciones, felinos y refugios, y filtrar |
| Usuario (`user`) | Lo anterior, más crear felinos y refugios, y editar o eliminar **solo los suyos** |
| Administrador (`admin`) | Crear, editar y eliminar **cualquier** felino o refugio |

Todos los que se registran entran como `user`. El rol `admin` solo se asigna desde el servidor. Los permisos los hace cumplir el **backend** (responde `401` sin sesión y `403` sin permiso); el frontend solo oculta los botones.

## API REST

Base: `http://localhost:3333/api`. Las rutas que modifican datos necesitan el header `Authorization: Bearer <token>`.

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| POST | `/usuarios` | Registro | Público |
| POST | `/usuarios/login` | Login, devuelve el token JWT | Público |
| GET | `/usuarios/me` | Datos del usuario logueado | Token |
| GET | `/usuarios` | Listar usuarios | Admin |
| GET | `/usuarios/:id` | Ver un usuario | Admin |
| PATCH | `/usuarios/:id` | Editar nombre, email o rol | Admin |
| DELETE | `/usuarios/:id` | Eliminar un usuario | Admin |
| GET | `/secciones` | Lista de secciones | Público |
| GET | `/felinos` | Lista de felinos. Filtros: `seccion`, `especie`, `nombre`, `refugio`, `adoptado` | Público |
| GET | `/felinos/:id` | Un felino | Público |
| POST | `/felinos` | Crear felino | Token |
| PUT | `/felinos/:id` | Reemplazar felino | Dueño o admin |
| PATCH | `/felinos/:id` | Modificar algunos campos | Dueño o admin |
| DELETE | `/felinos/:id` | Eliminar felino | Dueño o admin |
| GET | `/refugios` | Lista de refugios | Público |
| GET | `/refugios/:id` | Un refugio | Público |
| GET | `/refugios/:id/felinos` | Felinos de un refugio | Público |
| POST | `/refugios` | Crear refugio | Token |
| PUT | `/refugios/:id` | Reemplazar refugio | Dueño o admin |
| DELETE | `/refugios/:id` | Eliminar refugio (falla con `409` si todavía tiene felinos) | Dueño o admin |

## Modelo de datos (colecciones de MongoDB)

- **usuarios**: `nombre`, `email` (único), `password` (encriptada con bcrypt), `rol`, `creadoEn`
- **refugios**: `nombre`, `foto`, `descripcion`, `creadoPor`, `creadoEn`
- **felinos**: `nombre`, `especie`, `edad`, `descripcion`, `link`, `imagen`, `seccion`, `refugioId`, `adoptado`, `creadoPor`, `creadoEn`

## Estructura

```
back/
  config/        conexión a MongoDB, secciones y datos del admin
  routes/        direcciones de la API y middlewares de cada una
  controllers/   reciben el pedido y arman la respuesta
  services/      lógica y acceso a MongoDB
  middlewares/   validación de datos (zod) y verificación del token JWT
  schemas/       reglas de validación de cada entidad
  utils/         errores HTTP y permisos
  main.js        arranque del servidor
  seed.js        datos de ejemplo
  admin.js       creación del usuario admin
front/src/
  pages/         una página por ruta
  components/    piezas reutilizables (tarjetas, formularios, menú, footer)
  context/       sesión del usuario (Context)
  hooks/         useDatos y useSession
  services/      todos los pedidos a la API (separados de las vistas)
  schemas/       validación de formularios con zod
  utils/         permisos y manejo de errores de validación
```

## Cumplimiento de las consignas

**Parcial 2 y Final**

- API REST separada del frontend, con autenticación JWT y contraseñas encriptadas (bcrypt)
- Usuarios y dos entidades más (refugios y felinos) con CRUD completo, en MongoDB
- Backend dividido en controladores, routers, servicios, middlewares y esquemas
- React con componentes funcionales, hooks, Context (sesión), Router y estado
- Vistas separadas de la lógica de la API (`front/src/services`)
- Validación de datos en backend y en frontend (zod)
- BackOffice (panel de administración de usuarios, refugios y felinos) y FrontOffice
- Backend y frontend publicados en Render

**Parcial 1** (resuelto con este mismo backend)

- Servidor Express en el puerto 3333, base `AH20232CP1` y driver nativo de MongoDB
- Menú con 5 secciones; cada una muestra solo sus felinos. Cada felino tiene nombre, especie, edad, descripción, link e imagen
- ABM completo y listado filtrable por varios campos
- Entidad "cliente" resuelta con **refugios**: un refugio puede tener o no felinos, cada felino pertenece a uno, y hay rutas para crear refugios, listarlos y ver los felinos de uno
- Las páginas dinámicas se resuelven con React consumiendo la API, según lo acordado con el profesor
