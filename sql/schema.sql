-- sql/schema.sql
-- Esquema de la base de datos de MiniBlog.
-- Relacion: un author puede tener muchos posts (1 a N).

-- Borro las tablas si ya existen para poder correr el script de nuevo sin errores.
-- El orden importa: primero posts porque depende de authors (FK).
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS authors;

-- Tabla de autores
CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  bio TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabla de posts
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indice en author_id porque casi siempre voy a buscar los posts de un autor.
CREATE INDEX idx_posts_author_id ON posts(author_id);
