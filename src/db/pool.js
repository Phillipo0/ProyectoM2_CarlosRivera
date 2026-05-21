// src/db/pool.js
// Aca configuro la conexion a la base de datos usando un Pool de pg.
// Un Pool reusa conexiones, asi no abro una nueva en cada query.

const { Pool } = require("pg");
require("dotenv").config();

// Si existe DATABASE_URL (como en Railway) la uso directamente.
// Si no, armo la config con las variables sueltas para correr en local.
let pool;

if (process.env.DATABASE_URL) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // Railway requiere SSL. En local normalmente no.
    ssl:
      process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : false,
  });
} else {
  pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "miniblog",
  });
}

module.exports = pool;
