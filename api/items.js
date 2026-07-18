// Vercel serverless function: /api/items
// GET  -> list all items
// POST -> create a new item (returns it with a generated id; not persisted)
//
// Data resets on cold start by design — mirrors how public mock APIs
// (e.g. JSONPlaceholder) behave, so tests stay repeatable and parallel-safe.

const items = [
  { id: 1, name: "Widget A", description: "First test item", price: 9.99 },
  { id: 2, name: "Widget B", description: "Second test item", price: 14.99 },
  { id: 3, name: "Widget C", description: "Third test item", price: 19.99 },
];

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();

  if (req.method === "GET") {
    return res.status(200).json({ success: true, count: items.length, data: items });
  }

  if (req.method === "POST") {
    const body = req.body || {};
    if (!body.name) {
      return res.status(400).json({ success: false, error: "name is required" });
    }
    const newItem = {
      id: Math.floor(Math.random() * 100000) + items.length + 1,
      name: body.name,
      description: body.description || "",
      price: body.price ?? 0,
    };
    return res.status(201).json({ success: true, data: newItem });
  }

  return res.status(405).json({ success: false, error: `Method ${req.method} not allowed` });
};
