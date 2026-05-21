-- sql/seed.sql
-- Datos de ejemplo para tener algo con que probar la API.

INSERT INTO authors (name, email, bio) VALUES
  ('Ana Torres', 'ana@example.com', 'Escribo sobre desarrollo web.'),
  ('Luis Gomez', 'luis@example.com', 'Backend developer y fan de Postgres.'),
  ('Maria Ruiz', 'maria@example.com', NULL);

INSERT INTO posts (author_id, title, content, published) VALUES
  (1, 'Mi primer post', 'Hola, este es mi primer post en MiniBlog.', true),
  (1, 'Aprendiendo Express', 'Express es un framework de Node muy sencillo.', true),
  (2, 'Por que me gusta SQL', 'SQL me parece muy potente para consultas.', false),
  (2, 'Postgres tips', 'Acordate de usar indices en las columnas de busqueda.', true);
