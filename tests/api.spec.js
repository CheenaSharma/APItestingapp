// Sample Playwright API tests against the deployed REST API Tester.
// Run with: BASE_URL=https://your-deployed-url npx playwright test
// (defaults to http://localhost:3000 for local dev)

const { test, expect } = require("@playwright/test");

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

test.describe("Items API", () => {
  test("GET /api/items returns a list", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/items`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
  });

  test("GET /api/items/1 returns a single item", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/items/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.id).toBe(1);
  });

  test("GET /api/items/999 returns 404", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/items/999`);
    expect(res.status()).toBe(404);
  });

  test("POST /api/items creates an item", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/items`, {
      data: { name: "Test Widget", description: "Created by Playwright", price: 5.5 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.data.name).toBe("Test Widget");
    expect(body.data.id).toBeTruthy();
  });

  test("POST /api/items without name returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/items`, { data: {} });
    expect(res.status()).toBe(400);
  });

  test("PUT /api/items/1 updates an item", async ({ request }) => {
    const res = await request.put(`${BASE_URL}/api/items/1`, {
      data: { name: "Widget A (updated)", price: 11.11 },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.name).toBe("Widget A (updated)");
    expect(body.data.price).toBe(11.11);
  });

  test("DELETE /api/items/2 deletes an item", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/items/2`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  test("DELETE /api/items/999 returns 404", async ({ request }) => {
    const res = await request.delete(`${BASE_URL}/api/items/999`);
    expect(res.status()).toBe(404);
  });
});
