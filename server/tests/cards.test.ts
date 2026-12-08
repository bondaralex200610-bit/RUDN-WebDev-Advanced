import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);
afterAll(() => pool.end());

describe("cards API", () => {
  it("returns three cards for unauthenticated GET", async () => {
    const response = await request(app).get("/cards");
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(3);
  });

  it("rejects create without authentication", async () => {
    const response = await request(app).post("/cards").send({ title: "Тест" });
    expect(response.status).toBe(401);
  });

  it("creates card after login", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });
    const response = await agent.post("/cards").send({ title: "Тестовая карточка" });
    expect(response.status).toBe(201);
  });

  it("returns 403 for Anna deleting Boris card", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });
    const response = await agent.delete("/cards/2");
    expect(response.status).toBe(403);
  });

  it("allows moderator to delete Boris card", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "boris@example.com", password: "qwerty123" });
    const response = await agent.delete("/cards/2");
    expect(response.status).toBe(204);
  });

  it("returns 404 for missing card", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "boris@example.com", password: "qwerty123" });
    const response = await agent.delete("/cards/999");
    expect(response.status).toBe(404);
  });

  it("returns 400 for invalid card id", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "boris@example.com", password: "qwerty123" });
    const response = await agent.delete("/cards/abc");
    expect(response.status).toBe(400);
  });

  it("marks card done after login", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });
    const response = await agent.patch("/cards/2/done").send({ isDone: true });
    expect(response.status).toBe(200);
    expect(response.body.isDone).toBe(true);
  });

  it("runs a full user scenario", async () => {
    const agent = request.agent(app);
    await agent.post("/auth/register").send({ email: "scenario@example.com", password: "test1234" });

    expect((await agent.post("/cards").send({ title: "До входа" })).status).toBe(401);
    await agent.post("/auth/login").send({ email: "anna@example.com", password: "qwerty123" });

    const created = await agent.post("/cards").send({ title: "Сценарная карточка" });
    expect(created.status).toBe(201);
    expect((await agent.get("/cards")).body.some((card: { title: string }) =>
      card.title === "Сценарная карточка",
    )).toBe(true);

    expect((await agent.delete("/cards/2")).status).toBe(403);
    await agent.post("/auth/logout");
    expect((await agent.post("/cards").send({ title: "После выхода" })).status).toBe(401);
  });
});
