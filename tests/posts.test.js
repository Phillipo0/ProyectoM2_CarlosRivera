// tests/posts.test.js
// Tests de los endpoints de posts.

const request = require("supertest");
const app = require("../src/app");
const postsService = require("../src/services/postsService");
const authorsService = require("../src/services/authorsService");

jest.mock("../src/services/postsService");
jest.mock("../src/services/authorsService");

describe("Endpoints de posts", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // GET /posts
  test("GET /posts devuelve la lista de posts con status 200", async () => {
    const fakePosts = [
      { id: 1, author_id: 1, title: "Post 1", content: "contenido" },
    ];
    postsService.getAllPosts.mockResolvedValue(fakePosts);

    const res = await request(app).get("/posts");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(fakePosts);
  });

  // GET /posts/:id no encontrado
  test("GET /posts/:id devuelve 404 cuando no existe", async () => {
    postsService.getPostById.mockResolvedValue(undefined);

    const res = await request(app).get("/posts/999");

    expect(res.status).toBe(404);
  });

  // POST /posts correcto
  test("POST /posts crea un post y devuelve 201", async () => {
    const nuevo = {
      id: 5,
      author_id: 1,
      title: "Nuevo post",
      content: "algo",
      published: false,
    };
    // El autor existe
    authorsService.getAuthorById.mockResolvedValue({ id: 1, name: "Ana" });
    postsService.createPost.mockResolvedValue(nuevo);

    const res = await request(app).post("/posts").send({
      author_id: 1,
      title: "Nuevo post",
      content: "algo",
    });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Nuevo post");
  });

  // POST /posts sin titulo -> 400
  test("POST /posts sin titulo devuelve 400", async () => {
    const res = await request(app).post("/posts").send({
      author_id: 1,
      content: "algo",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  // POST /posts con autor inexistente -> 400
  test("POST /posts con autor inexistente devuelve 400", async () => {
    // El autor no existe
    authorsService.getAuthorById.mockResolvedValue(undefined);

    const res = await request(app).post("/posts").send({
      author_id: 999,
      title: "Post",
      content: "algo",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  // GET /posts/author/:authorId correcto
  test("GET /posts/author/:authorId devuelve los posts del autor", async () => {
    authorsService.getAuthorById.mockResolvedValue({ id: 1, name: "Ana" });
    postsService.getPostsByAuthor.mockResolvedValue([
      { post_id: 1, title: "Post 1", author_name: "Ana" },
    ]);

    const res = await request(app).get("/posts/author/1");

    expect(res.status).toBe(200);
    expect(res.body[0].author_name).toBe("Ana");
  });

  // GET /posts/author/:authorId con autor inexistente -> 404
  test("GET /posts/author/:authorId devuelve 404 si el autor no existe", async () => {
    authorsService.getAuthorById.mockResolvedValue(undefined);

    const res = await request(app).get("/posts/author/999");

    expect(res.status).toBe(404);
  });

  // DELETE /posts/:id correcto -> 204
  test("DELETE /posts/:id devuelve 204 cuando borra", async () => {
    postsService.deletePost.mockResolvedValue({ id: 1 });

    const res = await request(app).delete("/posts/1");

    expect(res.status).toBe(204);
  });
});
