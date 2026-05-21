// src/db/setup.js
// Este script lee el archivo sql/schema.sql y lo ejecuta contra la base.
// Lo corro con: npm run db:setup

const fs = require("fs");
const path = require("path");
const pool = require("./pool");

async function setup() {
  try {
    // Leo el archivo SQL como texto
    const schemaPath = path.join(__dirname, "..", "..", "sql", "schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf8");

    // Ejecuto todo el SQL de una
    await pool.query(sql);
    console.log("Tablas creadas correctamente.");
  } catch (err) {
    console.error("Error creando las tablas:", err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setup();
