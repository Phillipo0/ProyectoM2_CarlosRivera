// src/services/postsService.js
// Queries SQL para los posts. Tambien parametrizadas.

const pool = require("../db/pool");

// Devuelve todos los posts
async function getAllPosts() {
  const result = await pool.query(
    "SELECT * FROM posts ORDER BY id ASC"
  );
  return result.rows;
}

// Devuelve un post por id
async function getPostById(id) {
  const result = await pool.query(
    "SELECT * FROM posts WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

// Devuelve los posts de un autor, con los datos del autor incluidos (JOIN).
// Uso alias para que no se pisen las columnas id y created_at de las 2 tablas.
async function getPostsByAuthor(authorId) {
  const result = await pool.query(
    `SELECT
       p.id AS post_id,
       p.title,
       p.content,
       p.published,
       p.created_at AS post_created_at,
       a.id AS author_id,
       a.name AS author_name,
       a.email AS author_email,
       a.bio AS author_bio
     FROM posts p
     JOIN authors a ON p.author_id = a.id
     WHERE p.author_id = $1
     ORDER BY p.id ASC`,
    [authorId]
  );
  return result.rows;
}

// Crea un post nuevo
async function createPost(authorId, title, content, published) {
  const result = await pool.query(
    `INSERT INTO posts (author_id, title, content, published)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [authorId, title, content, published]
  );
  return result.rows[0];
}

// Actualiza un post
async function updatePost(id, title, content, published) {
  const result = await pool.query(
    `UPDATE posts
     SET title = $1, content = $2, published = $3
     WHERE id = $4
     RETURNING *`,
    [title, content, published, id]
  );
  return result.rows[0];
}

// Borra un post
async function deletePost(id) {
  const result = await pool.query(
    "DELETE FROM posts WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  updatePost,
  deletePost,
};
