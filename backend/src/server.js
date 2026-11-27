// server.js
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true }));
});

server.listen(3000, () => console.log("http://localhost:3000"));

// curl -X POST "https://api.firecrawl.dev/v2/search" \
//   -H "Authorization: Bearer fc-REDACTED-ROTATE-THIS-KEY" \
//   -H "Content-Type: application/json" \
//   -d '{"query": "firecrawl web scraping", "limit": 5}'