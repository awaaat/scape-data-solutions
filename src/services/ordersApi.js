// src/services/ordersApi.js
// Client for the Django `orders` app (/api/orders/...). Same app the thesis storefront uses; this build is site "main".

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Which storefront this build is. Sent explicitly so it also works on localhost.
export const SITE_KEY = "main";

export class OrderApiError extends Error {
  constructor(message, status, fieldErrors) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors || null;
  }
}

const NETWORK_MSG =
  "Couldn't reach the server. Check your connection and try again, or email us at info@scapedatasolutions.com";

async function requestOnce(path, { method = "GET", body, form } = {}) {
  let res;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 90000);
  try {
    res = await fetch(`${API_BASE_URL}/orders${path}`, {
      method,
      signal: ctrl.signal,
      credentials: "include",
      headers: form || body === undefined ? undefined : { "Content-Type": "application/json" },
      body: form ? form : body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new OrderApiError(NETWORK_MSG, 0);
  }
  clearTimeout(timer);
  if (res.status === 204) return null;
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }

  if (res.status === 429) throw new OrderApiError("Too many requests. Please wait a minute and try again.", 429);
  if (!res.ok) {
    if (data && typeof data === "object") {
      const key = Object.keys(data)[0];
      const first = Array.isArray(data[key]) ? data[key][0] : data[key];
      const fieldErrors = res.status === 400 ? data : null;
      throw new OrderApiError(typeof first === "string" ? first : "Please check your details and try again.", res.status, fieldErrors);
    }
    throw new OrderApiError("Something went wrong. Please try again or email info@scapedatasolutions.com", res.status);
  }
  return data;
}

async function request(path, opts = {}) {
  const retryable = (opts.method || "GET") !== "POST" || /\/submit\/$/.test(path);
  const delays = retryable ? [2000, 5000, 10000] : [];
  for (let attempt = 0; ; attempt++) {
    try {
      return await requestOnce(path, opts);
    } catch (err) {
      const transient = err.status === 0 || err.status === 502 || err.status === 503 || err.status === 504;
      if (!transient || attempt >= delays.length) throw err;
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }
}

// ── Relay: the page never waits on the backend (see api/order-relay.mjs).
const RELAY = "/api/order-relay";
const RELAY_NET_MSG = "Couldn't reach the server. Check your connection and try again, or email us at info@scapedatasolutions.com";
async function relayRequest(method, query, body) {
  let res;
  try {
    res = await fetch(`${RELAY}${query}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new OrderApiError(RELAY_NET_MSG, 0);
  }
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) {
    throw new OrderApiError((data && data.error) || "Something went wrong. Please try again or email info@scapedatasolutions.com", res.status);
  }
  return data;
}
function checkOp(d) {
  if (d && d.status === "failed") throw new OrderApiError(d.error || "Please check your details and try again.", 400);
  return d;
}
export const getCatalog = () => relayRequest("GET", "?action=catalog");
export const startOrder = (payload) => relayRequest("POST", "", { action: "start", body: { site: SITE_KEY, ...payload } }).then(checkOp);
export const getOrder = (token) => relayRequest("GET", `?action=status&id=${encodeURIComponent(token)}`).then(checkOp);
export const saveOrder = (token, payload) => relayRequest("POST", "", { action: "op", id: token, type: "save", body: payload }).then(checkOp);
export const submitOrder = (token, payload = {}) =>
  relayRequest("POST", "", { action: "op", id: token, type: "submit", body: payload }).then((d) => {
    checkOp(d);
    return d.status === "done" ? d.result : { reference: d.reference, status: "received", processing: true };
  });
export const deleteOrderFile = async (token, id) =>
  request(`/${encodeURIComponent(await resolveToken(token))}/files/${id}/`, { method: "DELETE" });
function uploadOrderFileDirect(token, file) {
  const form = new FormData();
  form.append("file", file);
  return request(`/${encodeURIComponent(token)}/files/`, { method: "POST", form });
}

// ── helpers ──
const TOKEN_KEY = `scape_order_token_${SITE_KEY}`;
const resolveToken = async (token) => (await relayRequest("POST", "", { action: "resolve", id: token })).token;
export async function uploadOrderFile(token, file) {
  const backendToken = await resolveToken(token);
  const rec = await uploadOrderFileDirect(backendToken, file);
  relayRequest("POST", "", { action: "file", id: token, file: rec }).catch(() => {});
  return rec;
}

export const loadToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; } };
export const saveToken = (t) => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* private mode */ } };
export const clearToken = () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } };

export function attribution() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  new URLSearchParams((window.location.hash || "").replace(/^#/, "")).forEach((v, k) => { if (!p.has(k)) p.set(k, v); });
  const utm = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => {
    if (p.get(k)) utm[k] = p.get(k).slice(0, 200);
  });
  return { page_url: window.location.href.slice(0, 500), referrer: (document.referrer || "").slice(0, 500), utm };
}
