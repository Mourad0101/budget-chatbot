/**
 * API client — all HTTP calls to the FastAPI backend.
 *
 * Base URL is read from the Vite environment variable VITE_API_URL.
 * Falls back to http://localhost:8000 for local development.
 *
 * To override, create a frontend/.env.local file:
 *   VITE_API_URL=https://your-backend.railway.app
 */
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

/* ── Expenses ─────────────────────────────────────────────── */

export const getExpenses = () =>
  fetch(`${BASE}/expenses`).then((r) => {
    if (!r.ok) throw new Error(`GET /expenses failed: ${r.status}`);
    return r.json();
  });

export const addExpense = (data) =>
  fetch(`${BASE}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => {
    if (!r.ok) throw new Error(`POST /expenses failed: ${r.status}`);
    return r.json();
  });

export const deleteExpense = (id) =>
  fetch(`${BASE}/expenses/${id}`, { method: "DELETE" }).then((r) => {
    if (!r.ok) throw new Error(`DELETE /expenses/${id} failed: ${r.status}`);
    return r.json();
  });

/* ── Chat ─────────────────────────────────────────────────── */

export const askChatbot = (message) =>
  fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  }).then((r) => {
    if (!r.ok) throw new Error(`POST /chat failed: ${r.status}`);
    return r.json();
  });