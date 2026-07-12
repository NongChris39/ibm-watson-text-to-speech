const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("./server");

test("GET /api/health returns an OK status", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("POST /api/tts rejects an empty request", async () => {
  const response = await request(app)
    .post("/api/tts")
    .send({ text: "   " });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.error, "Text is required.");
});

test("POST /api/tts rejects text longer than 5000 characters", async () => {
  const response = await request(app)
    .post("/api/tts")
    .send({ text: "a".repeat(5001) });

  assert.equal(response.statusCode, 400);
  assert.match(response.body.error, /5000/);
});

test("Unknown API endpoints return 404", async () => {
  const response = await request(app).get("/api/unknown");

  assert.equal(response.statusCode, 404);
  assert.equal(response.body.error, "API endpoint not found.");
});
