import { useState } from "react";
import { addExpense } from "../api";

const CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Shopping",
  "Entertainment",
  "Health",
  "Housing",
  "Education",
  "Travel",
  "Other",
];

export default function ExpenseForm({ onClose, onAdded }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.amount || !form.category || !form.date) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await addExpense({ ...form, amount: parseFloat(form.amount) });
      onAdded();
    } catch {
      setError("Failed to save expense. Please try again.");
      setLoading(false);
    }
  };

  /* Close on overlay click */
  const onOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={onOverlayClick} id="expense-modal-overlay">
      <div className="modal-card" id="expense-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">Add Expense</h2>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            id="modal-close-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Amount */}
            <div className="form-group">
              <label className="form-label" htmlFor="expense-amount">Amount *</label>
              <input
                id="expense-amount"
                className="form-input"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => set("amount", e.target.value)}
                required
                autoFocus
              />
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="expense-date">Date *</label>
              <input
                id="expense-date"
                className="form-input"
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
                required
              />
            </div>

            {/* Category */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="expense-category">Category *</label>
              <select
                id="expense-category"
                className="form-input"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                required
                style={{ cursor: "pointer" }}
              >
                <option value="">Select a category…</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="expense-description">Description</label>
              <input
                id="expense-description"
                className="form-input"
                type="text"
                placeholder="Optional note…"
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: "var(--danger)", fontSize: 13, marginTop: 10 }}>
              {error}
            </p>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              id="cancel-expense-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              id="submit-expense-btn"
            >
              {loading ? "Saving…" : "Add Expense"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}