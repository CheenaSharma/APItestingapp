// Netlify function backing /api/items/:id (see netlify.toml redirects)
// GET    -> fetch a single item
// PUT    -> update a single item (returns the merged result; not persisted)
// DELETE -> delete a single item (returns confirmation; not persisted)

const items = [
  { id: 1, name: "Widget A", description: "First test item", price: 9.99 },
  { id: 2, name: "Widget B", description: "Second test item", price: 14.99 },
  { id: 3, name: "Widget C", description: "Third test item", price: 19.99 },
];

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };

  const id = event.queryStringParameters && event.queryStringParameters.id;
  const itemId = parseInt(id, 10);
  const existing = items.find((i) => i.id === itemId);

  if (event.httpMethod === "GET") {
    if (!existing) return { statusCode: 404, headers, body: JSON.stringify({ success: false, error: `Item ${id} not found` }) };
    return { statusCode: 200, headers, body: JSON.stringify({ success: true, data: existing }) };
  }

  if (event.httpMethod === "PUT") {
    let body = {};
    try {
      body = JSON.parse(event.body || "{}");
    } catch (e) {
      /* ignore malformed body */
    }
    const updated = {
      id: itemId,
      name: body.name ?? (existing ? existing.name : "Untitled"),
      description: body.description ?? (existing ? existing.description : ""),
      price: body.price ?? (existing ? existing.price : 0),
    };
    return { statusCode: 200, headers, body: JSON.stringify({ success: true, data: updated }) };
  }

  if (event.httpMethod === "DELETE") {
    if (!existing) return { statusCode: 404, headers, body: JSON.stringify({ success: false, error: `Item ${id} not found` }) };
    return { statusCode: 200, headers, body: JSON.stringify({ success: true, message: `Item ${id} deleted` }) };
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ success: false, error: `Method ${event.httpMethod} not allowed` }),
  };
};
