# MiniBlog API

API REST sencilla para gestionar **autores** y **posts**, hecha con Node.js + Express y PostgreSQL. Es la base del servicio de contenidos MiniBlog de DevSpark, pensada para que el equipo de frontend pueda empezar a integrar y DevOps pueda desplegarla.

El modelo es del tipo JSONPlaceholder: un autor puede tener muchos posts (relación 1 a N).

## Tecnologías

- Node.js + Express
- PostgreSQL (con la librería `pg`, usando SQL directo)
- Jest + Supertest para los tests
- OpenAPI + Swagger UI para la documentación

## Estructura del proyecto

```
miniblog/
├── src/
│   ├── index.js              # arranca el servidor
│   ├── app.js                # configura Express (rutas, middlewares)
│   ├── db/
│   │   ├── pool.js           # conexión a Postgres
│   │   ├── setup.js          # crea las tablas (corre schema.sql)
│   │   └── seed.js           # carga datos de ejemplo (corre seed.sql)
│   ├── routes/
│   │   ├── authors.js        # endpoints de autores
│   │   └── posts.js          # endpoints de posts
│   └── services/
│       ├── authorsService.js # queries SQL de autores
│       └── postsService.js   # queries SQL de posts
├── sql/
│   ├── schema.sql            # creación de tablas
│   └── seed.sql              # datos de ejemplo
├── tests/
│   ├── authors.test.js
│   └── posts.test.js
├── openapi.yaml              # documentación de la API
├── .env.example              # ejemplo de variables de entorno
└── package.json
```

## Requisitos

- Node.js 18 o superior
- PostgreSQL instalado y corriendo en local

## Cómo ejecutar en local

**1. Instalar dependencias**

```bash
npm install
```

**2. Crear el archivo `.env`**

Copia el ejemplo y rellena con tus datos:

```bash
cp .env.example .env
```

Para correr en local usá las variables sueltas (`DB_HOST`, `DB_USER`, etc.). Asegurate de haber creado la base de datos en Postgres antes:

```bash
createdb miniblog
```

(o desde `psql`: `CREATE DATABASE miniblog;`)

**3. Crear las tablas**

```bash
npm run db:setup
```

**4. (Opcional) Cargar datos de ejemplo**

```bash
npm run db:seed
```

**5. Arrancar el servidor**

```bash
npm start
```

La API queda corriendo en `http://localhost:3000`. Para chequear que está viva podés entrar a la raíz `/` y debería responder un mensaje.

## Endpoints

### Autores

| Método | Ruta             | Descripción              |
|--------|------------------|--------------------------|
| GET    | `/authors`       | Listar todos los autores |
| GET    | `/authors/:id`   | Detalle de un autor      |
| POST   | `/authors`       | Crear un autor           |
| PUT    | `/authors/:id`   | Actualizar un autor      |
| DELETE | `/authors/:id`   | Eliminar un autor        |

### Posts

| Método | Ruta                        | Descripción                          |
|--------|-----------------------------|--------------------------------------|
| GET    | `/posts`                    | Listar todos los posts               |
| GET    | `/posts/:id`                | Detalle de un post                   |
| GET    | `/posts/author/:authorId`   | Posts de un autor (con datos del autor) |
| POST   | `/posts`                    | Crear un post                        |
| PUT    | `/posts/:id`                | Actualizar un post                   |
| DELETE | `/posts/:id`                | Eliminar un post                     |

### Ejemplos de uso (curl)

Crear un autor:

```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{"name": "Ana Torres", "email": "ana@example.com", "bio": "Hola"}'
```

Crear un post:

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"author_id": 1, "title": "Mi post", "content": "Contenido", "published": true}'
```

### Validaciones

- En autores, `name` y `email` no pueden estar vacíos.
- El `email` del autor es único.
- En posts, `title`, `content` y `author_id` no pueden estar vacíos.
- Al crear un post se verifica que el autor exista.

### Códigos de respuesta

- `200` OK
- `201` Creado
- `204` Borrado (sin contenido)
- `400` Datos inválidos
- `404` No encontrado
- `500` Error del servidor

## Cómo ejecutar los tests

Los tests usan Jest y Supertest. Mockean los services, así que **no necesitan una base de datos real** para correr.

```bash
npm test
```

Cubren los casos críticos: validaciones (campos vacíos, email duplicado), códigos de estado correctos (200/201/204/400/404) y el caso de crear un post con un autor inexistente.

## Documentación OpenAPI

La documentación está en el archivo `openapi.yaml` y se sirve con Swagger UI. Con el servidor corriendo, entrá a:

```
http://localhost:3000/docs
```

Ahí podés ver todos los endpoints y probarlos desde el navegador.

## Deployment en Railway

Railway detecta el proyecto Node automáticamente y corre `npm start`.

**Pasos:**

1. Subir el repo a GitHub.
2. En Railway, crear un proyecto nuevo y elegir "Deploy from GitHub repo".
3. Agregar un servicio de **PostgreSQL** desde el botón "New" → "Database" → "PostgreSQL".
4. En el servicio de la app, ir a la pestaña **Variables** y configurar:
   - `DATABASE_URL`: Railway la genera al crear la base. La podés referenciar con `${{Postgres.DATABASE_URL}}`.
   - `NODE_ENV`: `production` (esto activa SSL en la conexión).
   - `PORT` la asigna Railway sola, no hace falta tocarla (la app la lee de `process.env.PORT`).
5. Deployar. Railway corre `npm install` y luego `npm start`.

**Crear las tablas en producción:**

La primera vez hay que correr el setup contra la base de Railway. Lo más fácil es usar la pestaña de la base de datos en Railway para conectarse con `psql` y pegar el contenido de `sql/schema.sql` (y opcionalmente `sql/seed.sql`). También se puede correr `npm run db:setup` localmente apuntando `DATABASE_URL` a la base de Railway.

**Internal URL vs Public URL:**

- **Internal URL**: la usan otros servicios dentro del mismo proyecto de Railway (por ejemplo, si el frontend está en el mismo proyecto). No es accesible desde afuera.
- **Public URL**: Railway la genera en "Settings" → "Networking" → "Generate Domain". Esta es la que el frontend usa desde fuera de Railway. Queda con la forma `https://miniblog-api-production.up.railway.app`.

**Variables de entorno (resumen):**

| Variable        | Local                | Railway (producción)           |
|-----------------|----------------------|--------------------------------|
| `PORT`          | 3000                 | la asigna Railway              |
| `DATABASE_URL`  | (no se usa)          | `${{Postgres.DATABASE_URL}}`   |
| `DB_HOST` etc.  | localhost, etc.      | (no se usan)                   |
| `NODE_ENV`      | (vacío)              | `production`                   |

## Seguridad básica

- Las queries SQL están parametrizadas (`$1`, `$2`...) para evitar SQL injection.
- El archivo `.env` está en el `.gitignore`, así que **las credenciales no se suben a GitHub**. Solo se sube `.env.example`.

## Uso de AI en el proyecto

Usé un asistente de AI de forma puntual: principalmente para resolver una duda sobre cómo configurar SSL en la conexión de `pg` para Railway, y para repasar la sintaxis del archivo `openapi.yaml`. El diseño del esquema, los endpoints, las validaciones y los tests los escribí yo a mano siguiendo la documentación de Express y de la librería `pg`.
