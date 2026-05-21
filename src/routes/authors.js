// src/routes/authors.js
// Endpoints CRUD para los autores.

const express = require("express");
const router = express.Router();
const authorsService = require("../services/authorsService");

// GET /authors - listar todos los autores
router.get("/", async (req, res) => {
  try {
    const authors = await authorsService.getAllAuthors();
    res.status(200).json(authors);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al obtener los autores" });
  }
});

// GET /authors/:id - detalle de un autor
router.get("/:id", async (req, res) => {
  try {
    const author = await authorsService.getAuthorById(req.params.id);
    if (!author) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }
    res.status(200).json(author);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al obtener el autor" });
  }
});

// POST /authors - crear un autor
router.post("/", async (req, res) => {
  try {
    const { name, email, bio } = req.body;

    // Validacion: name no puede estar vacio
    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    // Validacion: email obligatorio
    if (!email || email.trim() === "") {
      return res.status(400).json({ error: "El email es obligatorio" });
    }

    // Validacion: email unico
    const existing = await authorsService.getAuthorByEmail(email);
    if (existing) {
      return res.status(400).json({ error: "Ya existe un autor con ese email" });
    }

    // Si no mandan bio, guardo null
    const newAuthor = await authorsService.createAuthor(
      name,
      email,
      bio || null
    );
    res.status(201).json(newAuthor);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al crear el autor" });
  }
});

// PUT /authors/:id - actualizar un autor
router.put("/:id", async (req, res) => {
  try {
    const { name, email, bio } = req.body;
    const id = req.params.id;

    // Primero verifico que el autor exista
    const author = await authorsService.getAuthorById(id);
    if (!author) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }

    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    if (!email || email.trim() === "") {
      return res.status(400).json({ error: "El email es obligatorio" });
    }

    // Si cambia el email, verifico que no este usado por OTRO autor
    const existing = await authorsService.getAuthorByEmail(email);
    if (existing && existing.id !== Number(id)) {
      return res.status(400).json({ error: "Ya existe un autor con ese email" });
    }

    const updated = await authorsService.updateAuthor(
      id,
      name,
      email,
      bio || null
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al actualizar el autor" });
  }
});

// DELETE /authors/:id - eliminar un autor
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await authorsService.deleteAuthor(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }
    // 204 = sin contenido, se borro bien
    res.status(204).send();
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Error al eliminar el autor" });
  }
});

module.exports = router;
