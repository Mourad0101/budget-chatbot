const BASE = "http://localhost:8000";

export const addExpense = (data) =>
  fetch(`${BASE}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const getExpenses = () =>
  fetch(`${BASE}/expenses`).then((r) => r.json());

export const deleteExpense = (id) =>
  fetch(`${BASE}/expenses/${id}`, { method: "DELETE" }).then((r) => r.json());

export const askChatbot = (message) =>
  fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  }).then((r) => r.json());