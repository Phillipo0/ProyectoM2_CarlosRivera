// tests/authors.test.js
// Tests de los endpoints de autores.
// Mockeo el service para no depender de una base de datos real,
// asi los tests corren rapido y prueban la logica de las rutas.

const request = require("supertest");
const app = require("../src/app");
const authorsService = require("../src/services/authorsService");

// Le digo a Jest que reemplace el modulo del service por mocks
jest.mock("../src/services/authorsService");

describe("Endpoints de autores", () => {
  // Limpio los mocks despues de cada test para que no se mezclen
  afterEach(() => {
    jest.clearAllMocks();
  });

  // GET /authors
  test("GET /authors devuelve la lista de autores con status 200", async () => {
    const fakeAuthors = [
      { id: 1, name: "Ana", email: "ana@example.com", bio: null },
      { id: 2, name: "Luis", email: "luis@example.com", bio: null },
    ];
    authorsService.getAllAuthors.mockResolvedValue(fakeAuthors);

    const res = await request(app).get("/authors");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(fakeAuthors);
  });

  // GET /authors/:id encontrado
  test("GET /authors/:id devuelve el autor cuando existe", async () => {
    const fakeAuthor = { id: 1, name: "Ana", email: "ana@example.com" };
    authorsService.getAuthorById.mockResolvedValue(fakeAuthor);

    const res = await request(app).get("/authors/1");

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Ana");
  });

  // GET /authors/:id no encontrado
  test("GET /authors/:id devuelve 404 cuando no existe", async () => {
    authorsService.getAuthorById.mockResolvedValue(undefined);

    const res = await request(app).get("/authors/999");

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  // POST /authors correcto
  test("POST /authors crea un autor y devuelve 201", async () => {
    const nuevo = {
      id: 3,
      name: "Maria",
      email: "maria@example.com",
      bio: null,
    };
    // El email no existe todavia
    authorsService.getAuthorByEmail.mockResolvedValue(undefined);
    authorsService.createAuthor.mockResolvedValue(nuevo);

    const res = await request(app)
      .post("/authors")
      .send({ name: "Maria", email: "maria@example.com" });

    expect(res.status).toBe(201);
    expect(res.body.id).toBe(3);
  });

  // POST /authors sin nombre -> 400
  test("POST /authors sin nombre devuelve 400", async () => {
    const res = await request(app)
      .post("/authors")
      .send({ email: "test@example.com" });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  // POST /authors con email duplicado -> 400
  test("POST /authors con email duplicado devuelve 400", async () => {
    // Simulo que ya existe un autor con ese email
    authorsService.getAuthorByEmail.mockResolvedValue({
      id: 1,
      email: "ana@example.com",
    });

    const res = await request(app)
      .post("/authors")
      .send({ name: "Otra Ana", email: "ana@example.com" });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  // DELETE /authors/:id correcto -> 204
  test("DELETE /authors/:id devuelve 204 cuando borra", async () => {
    authorsService.deleteAuthor.mockResolvedValue({ id: 1 });

    const res = await request(app).delete("/authors/1");

    expect(res.status).toBe(204);
  });

  // DELETE /authors/:id no existe -> 404
  test("DELETE /authors/:id devuelve 404 cuando no existe", async () => {
    authorsService.deleteAuthor.mockResolvedValue(undefined);

    const res = await request(app).delete("/authors/999");

    expect(res.status).toBe(404);
  });
});
