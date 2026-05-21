// src/db/seed.js
// Este script carga datos de ejemplo ejecutando sql/seed.sql.
// Lo corro con: npm run db:seed (despues de haber corrido db:setup)

const fs = require("fs");
const path = require("path");
const pool = require("./pool");

async function seed() {
  try {
    const seedPath = path.join(__dirname, "..", "..", "sql", "seed.sql");
    const sql = fs.readFileSync(seedPath, "utf8");

    await pool.query(sql);
    console.log("Datos de ejemplo insertados correctamente.");
  } catch (err) {
    console.error("Error insertando datos:", err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();
