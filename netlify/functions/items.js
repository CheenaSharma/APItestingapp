// Netlify function backing /api/items (see netlify.toml redirects)
// GET  -> list all items
// POST -> create a new item (returns it with a generated id; not persisted)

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

  if (event.httpMethod === "GET") {
    return { statusCode: 200, headers, body: JSON.stringify({ success: true, count: items.length, data: items }) };
  }

  if (event.httpMethod === "POST") {
    let body = {};
    try {
      body = JSON.parse(event.body || "{}");
    } catch (e) {
      /* ignore malformed body */
    }
    if (!body.name) {
      return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "name is required" }) };
    }
    const newItem = {
      id: Math.floor(Math.random() * 100000) + items.length + 1,
      name: body.name,
      description: body.description || "",
      price: body.price ?? 0,
    };
    return { statusCode: 201, headers, body: JSON.stringify({ success: true, data: newItem }) };
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ success: false, error: `Method ${event.httpMethod} not allowed` }),
  };
};
