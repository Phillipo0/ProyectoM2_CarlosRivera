// src/app.js
// Aca armo la app de Express con sus rutas y middlewares.
// La separo del index.js para poder importarla en los tests sin
// levantar el servidor en un puerto.

const express = require("express");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const authorsRouter = require("./routes/authors");
const postsRouter = require("./routes/posts");

const app = express();

// Middleware para leer JSON del body
app.use(express.json());

// Ruta simple para chequear que la API esta viva (util para Railway)
app.get("/", (req, res) => {
  res.status(200).json({ message: "MiniBlog API funcionando 🚀" });
});

// Documentacion OpenAPI con Swagger UI en /docs
// Cargo el archivo openapi.yaml
const swaggerDocument = YAML.load(
  path.join(__dirname, "..", "openapi.yaml")
);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rutas de la API
app.use("/authors", authorsRouter);
app.use("/posts", postsRouter);

// Si ninguna ruta coincide, devuelvo 404
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

module.exports = app;
