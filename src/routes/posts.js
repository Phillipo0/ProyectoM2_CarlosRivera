// src/routes/posts.js
// Endpoints CRUD para los posts.

const express = require("express");
const router = express.Router();
const postsService = require("../services/postsService");
const authorsService = require("../services/authorsService");

// GET /posts - listar todos los posts
router.get("/", async (req, res) => {
  try {
    const posts = await postsService.getAllPosts();
    res.status(200).json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al obtener los posts" });
  }
});

// GET /posts/author/:authorId - posts de un autor (con detalle del autor)
// OJO: esta ruta tiene que ir ANTES de /:id, sino Express piensa que
// "author" es un id.
router.get("/author/:authorId", async (req, res) => {
  try {
    const authorId = req.params.authorId;

    // Verifico que el autor exista
    const author = await authorsService.getAuthorById(authorId);
    if (!author) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }

    const posts = await postsService.getPostsByAuthor(authorId);
    res.status(200).json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al obtener los posts del autor" });
  }
});

// GET /posts/:id - detalle de un post
router.get("/:id", async (req, res) => {
  try {
    const post = await postsService.getPostById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post no encontrado" });
    }
    res.status(200).json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al obtener el post" });
  }
});

// POST /posts - crear un post
router.post("/", async (req, res) => {
  try {
    const { author_id, title, content, published } = req.body;

    // Validaciones: title, content y author_id obligatorios
    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "El titulo es obligatorio" });
    }
    if (!content || content.trim() === "") {
      return res.status(400).json({ error: "El contenido es obligatorio" });
    }
    if (!author_id) {
      return res.status(400).json({ error: "El author_id es obligatorio" });
    }

    // Verifico que el autor exista antes de crear el post
    const author = await authorsService.getAuthorById(author_id);
    if (!author) {
      return res.status(400).json({ error: "El autor indicado no existe" });
    }

    // Si no mandan published, por defecto false
    const newPost = await postsService.createPost(
      author_id,
      title,
      content,
      published || false
    );
    res.status(201).json(newPost);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al crear el post" });
  }
});

// PUT /posts/:id - actualizar un post
router.put("/:id", async (req, res) => {
  try {
    const { title, content, published } = req.body;
    const id = req.params.id;

    // Verifico que el post exista
    const post = await postsService.getPostById(id);
    if (!post) {
      return res.status(404).json({ error: "Post no encontrado" });
    }

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "El titulo es obligatorio" });
    }
    if (!content || content.trim() === "") {
      return res.status(400).json({ error: "El contenido es obligatorio" });
    }

    const updated = await postsService.updatePost(
      id,
      title,
      content,
      published || false
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al actualizar el post" });
  }
});

// DELETE /posts/:id - eliminar un post
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await postsService.deletePost(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Post no encontrado" });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al eliminar el post" });
  }
});

module.exports = router;
