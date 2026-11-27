// search.route.test.js — integration tests for GET /api/search with fetch mocked.
import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "./server.js";

function okResponse(payload) {
    return async () => ({ ok: true, status: 200, json: async () => payload });
}

test("200: Firecrawl v2 { data: { web: [...] } } is mapped to { items: [...] }", async (t) => {
    t.mock.method(
        globalThis,
        "fetch",
        okResponse({
            data: {
                web: [
                    {
                        url: "https://a",
                        title: "Title",
                        description: "![x](i.png) **Desc**",
                        position: 1,
                    },
                ],
            },
        }),
    );

    const res = await request(app).get("/api/search").query({ query: "test" });

    assert.equal(res.status, 200);
    assert.deepEqual(res.body.items, [
        { position: 1, title: "Title", description: "Desc", url: "https://a" },
    ]);
});

test("200: a flat data array is also accepted", async (t) => {
    t.mock.method(
        globalThis,
        "fetch",
        okResponse({ data: [{ url: "https://a", title: "T", description: "d" }] }),
    );

    const res = await request(app).get("/api/search").query({ query: "test" });

    assert.equal(res.status, 200);
    assert.equal(res.body.items.length, 1);
    assert.equal(res.body.items[0].url, "https://a");
});

test("200: a missing web key yields an empty array instead of crashing", async (t) => {
    t.mock.method(globalThis, "fetch", okResponse({ data: {} }));

    const res = await request(app).get("/api/search").query({ query: "test" });

    assert.equal(res.status, 200);
    assert.deepEqual(res.body.items, []);
});

test("query and limit are forwarded to Firecrawl in the request body", async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", okResponse({ data: { web: [] } }));

    await request(app).get("/api/search").query({ query: "cat" });

    const [url, init] = fetchMock.mock.calls[0].arguments;
    assert.equal(url, "https://api.firecrawl.dev/v2/search");
    assert.equal(init.method, "POST");
    assert.deepEqual(JSON.parse(init.body), { query: "cat", limit: 5 });
});

test("500: Firecrawl !ok responds with the internal error envelope", async (t) => {
    t.mock.method(globalThis, "fetch", async () => ({
        ok: false,
        status: 401,
        statusText: "Unauthorized",
        json: async () => ({ error: "bad key" }),
    }));

    const res = await request(app).get("/api/search").query({ query: "x" });

    assert.equal(res.status, 500);
    assert.deepEqual(res.body, { items: [], error: "Internal error" });
});

test("500: network failure responds with the internal error envelope", async (t) => {
    t.mock.method(globalThis, "fetch", async () => {
        throw new Error("network down");
    });

    const res = await request(app).get("/api/search").query({ query: "x" });

    assert.equal(res.status, 500);
    assert.deepEqual(res.body, { items: [], error: "Internal error" });
});
