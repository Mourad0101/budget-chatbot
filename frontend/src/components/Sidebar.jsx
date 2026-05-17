import { useState } from "react";
import { deleteExpense } from "../api";

/* ── tiny progress bar ────────────────────────────── */
function CategoryBar({ name, amount, total }) {
  const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
  return (
    <div style={{ marginBottom: 8 }}>
      <div className="expense-cat-row">
        <span className="expense-cat-name" title={name}>{name}</span>
        <span className="expense-cat-amount">${amount.toFixed(0)}</span>
      </div>
      <div style={{
        height: 3,
        borderRadius: 2,
        background: "rgba(255,255,255,0.08)",
        marginTop: 4,
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${pct}%`,
          background: "linear-gradient(90deg, #1d4ed8, #7c3aed)",
          borderRadius: 2,
          transition: "width 0.6s ease",
        }} />
      </div>
    </div>
  );
}

/* ── main sidebar ─────────────────────────────────── */
export default function Sidebar({
  open,
  onToggle,
  conversations,
  activeConvId,
  onNewChat,
  onSelectConv,
  expenses,
  onAddExpense,
  onExpenseDeleted,
}) {
  const [showExpenses, setShowExpenses] = useState(false);

  /* ── spending summary ── */
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});
  const categories = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  /* ── greeting ── */
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const handleDelete = async (id) => {
    await deleteExpense(id);
    onExpenseDeleted();
  };

  return (
    <aside className={`sidebar${open ? "" : " collapsed"}`}>

      {/* ── Brand ── */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">💰</div>
          <div>
            <div className="sidebar-brand-text">Budget AI</div>
            <div className="sidebar-brand-sub">{greeting}!</div>
          </div>
        </div>
        <button
          className="sidebar-icon-btn"
          onClick={onToggle}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
          id="sidebar-collapse-btn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18" />
          </svg>
        </button>
      </div>

      {/* ── New Chat ── */}
      <button className="new-chat-btn" onClick={onNewChat} id="new-chat-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        New Conversation
      </button>

      {/* ── Conversation History ── */}
      <div className="sidebar-section-label">Recent</div>
      <div className="conversations-list" role="list">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className={`conv-item${conv.id === activeConvId ? " active" : ""}`}
            role="listitem"
            tabIndex={0}
            onClick={() => onSelectConv(conv.id)}
            onKeyDown={(e) => e.key === "Enter" && onSelectConv(conv.id)}
            id={`conv-item-${conv.id}`}
          >
            <div className="conv-icon">💬</div>
            <div className="conv-info">
              <div className="conv-title">{conv.title}</div>
              <div className="conv-preview">{conv.preview}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-divider" />

      {/* ── Spending Overview ── */}
      {expenses.length > 0 && (
        <div className="sidebar-expense-summary">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div className="sidebar-section-label" style={{ padding: 0 }}>Spending Overview</div>
            <button
              className="sidebar-icon-btn"
              style={{ width: 24, height: 24 }}
              onClick={() => setShowExpenses((v) => !v)}
              title={showExpenses ? "Hide expenses" : "Show all expenses"}
              id="toggle-expense-list-btn"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {showExpenses
                  ? <path d="M18 15l-6-6-6 6" />
                  : <path d="M6 9l6 6 6-6" />}
              </svg>
            </button>
          </div>

          <div className="expense-total">${total.toFixed(2)}</div>
          <div className="expense-total-label">Total recorded · {expenses.length} expense{expenses.length !== 1 ? "s" : ""}</div>

          {/* Category bars */}
          <div style={{ marginTop: 14 }}>
            {categories.map(([cat, amt]) => (
              <CategoryBar key={cat} name={cat} amount={amt} total={total} />
            ))}
          </div>

          {/* Individual expense list (collapsible) */}
          {showExpenses && (
            <div style={{ marginTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10 }}>
              <div className="sidebar-section-label" style={{ padding: "0 0 8px" }}>All Expenses</div>
              {expenses.map((e) => (
                <div
                  key={e.id}
                  className="expense-item-row"
                  id={`expense-row-${e.id}`}
                >
                  <div className="expense-item-info">
                    <div className="expense-item-cat">{e.category}</div>
                    <div className="expense-item-date">{e.date}{e.description ? ` · ${e.description}` : ""}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span className="expense-item-amount">${e.amount.toFixed(2)}</span>
                    <button
                      className="expense-delete-btn"
                      onClick={() => handleDelete(e.id)}
                      aria-label={`Delete ${e.category} expense`}
                      id={`delete-expense-${e.id}`}
                      title="Delete expense"
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Add Expense ── */}
      <button
        className="sidebar-add-expense-btn"
        onClick={onAddExpense}
        id="add-expense-sidebar-btn"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Expense
      </button>

    </aside>
  );
}
