
const http = require("http");

const PORT = process.env.PORT || 3000;
const startedAt = Date.now();

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  if (
    req.url === "/" ||
    req.url === "/health" ||
    req.url === "/api/health"
  ) {
    return sendJson(res, 200, {
      service: "SolCloud Backend",
      status: "online",
      host: "disconnected",
      message: "SolCloud API is working!",
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      timestamp: new Date().toISOString()
    });
  }

  if (req.url === "/api/status") {
    return sendJson(res, 200, {
      backend: "online",
      host: "disconnected",
      session: null,
      mode: "starter"
    });
  }

  return sendJson(res, 404, {
    error: "Not found",
    availableRoutes: ["/health", "/api/health", "/api/status"]
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`SolCloud backend listening on port ${PORT}`);
});
