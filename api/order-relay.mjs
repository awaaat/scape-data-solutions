// api/order-relay.mjs (main storefront). Logic: relay/order-relay-core.mjs
import { makeRelay } from "../relay/order-relay-core.mjs";
export const config = { maxDuration: 300 };
const relay = makeRelay({ site: "main", backend: "https://scape-backend-xbq1.onrender.com/api" });
export default async function handler(req, res) {
  const out = await relay({ method: req.method, url: req.url, body: req.body, authorization: req.headers.authorization });
  res.setHeader("Cache-Control", "no-store");
  res.status(out.status).json(out.body);
}
