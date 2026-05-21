// src/services/authorsService.js
// Aca pongo todas las queries SQL relacionadas con los autores.
// Uso queries parametrizadas ($1, $2...) para evitar SQL injection.

const pool = require("../db/pool");

// Devuelve todos los autores
async function getAllAuthors() {
  const result = await pool.query(
    "SELECT * FROM authors ORDER BY id ASC"
  );
  return result.rows;
}

// Devuelve un autor por su id (o undefined si no existe)
async function getAuthorById(id) {
  const result = await pool.query(
    "SELECT * FROM authors WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

// Busca un autor por email. Lo uso para validar que el email sea unico.
async function getAuthorByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM authors WHERE email = $1",
    [email]
  );
  return result.rows[0];
}

// Crea un autor nuevo y devuelve la fila creada
async function createAuthor(name, email, bio) {
  const result = await pool.query(
    "INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING *",
    [name, email, bio]
  );
  return result.rows[0];
}

// Actualiza un autor existente y devuelve la fila actualizada
async function updateAuthor(id, name, email, bio) {
  const result = await pool.query(
    "UPDATE authors SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING *",
    [name, email, bio, id]
  );
  return result.rows[0];
}

// Borra un autor. Devuelve la fila borrada (o undefined si no existia).
async function deleteAuthor(id) {
  const result = await pool.query(
    "DELETE FROM authors WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

module.exports = {
  getAllAuthors,
  getAuthorById,
  getAuthorByEmail,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};
