// Vercel serverless function: /api/items/:id
// GET    -> fetch a single item
// PUT    -> update a single item (returns the merged result; not persisted)
// DELETE -> delete a single item (returns confirmation; not persisted)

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

  const { id } = req.query;
  const itemId = parseInt(id, 10);
  const existing = items.find((i) => i.id === itemId);

  if (req.method === "GET") {
    if (!existing) return res.status(404).json({ success: false, error: `Item ${id} not found` });
    return res.status(200).json({ success: true, data: existing });
  }

  if (req.method === "PUT") {
    const body = req.body || {};
    const updated = {
      id: itemId,
      name: body.name ?? existing?.name ?? "Untitled",
      description: body.description ?? existing?.description ?? "",
      price: body.price ?? existing?.price ?? 0,
    };
    return res.status(200).json({ success: true, data: updated });
  }

  if (req.method === "DELETE") {
    if (!existing) return res.status(404).json({ success: false, error: `Item ${id} not found` });
    return res.status(200).json({ success: true, message: `Item ${id} deleted` });
  }

  return res.status(405).json({ success: false, error: `Method ${req.method} not allowed` });
};
