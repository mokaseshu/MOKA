import http from "node:http";
import "./mocks.mjs";
import worker from "../src/index.js";
const env = { GOOGLE_KEY: "g", ANTHROPIC_KEY: "a", IG_TOKEN: "t", IG_USER_ID: "1", ALLOWED_ORIGINS: "http://127.0.0.1:8766" };
const delay = +(process.env.DELAY || 0);
http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const r = await worker.fetch(new Request("http://127.0.0.1:8788" + req.url, { method: req.method, headers: req.headers, body: req.method === "POST" ? body : undefined }), env);
  if (req.method === "POST" && req.url.endsWith("/scan") && delay) await new Promise(ok => setTimeout(ok, delay));
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(8788, () => console.log("mock api on 8788"));
