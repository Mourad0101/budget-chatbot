import { deleteExpense } from "../api";

export default function ExpenseList({ expenses, onDeleted }) {
  if (expenses.length === 0) return null;

  return (
    <div style={{ padding: "0 14px 14px" }}>
      {expenses.map((e) => (
        <div
          key={e.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 0",
            borderBottom: "1px solid var(--sidebar-border)",
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--sidebar-text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {e.category}
            </div>
            <div style={{ fontSize: 11, color: "var(--sidebar-text-muted)" }}>
              {e.date}
            </div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--sidebar-text)", whiteSpace: "nowrap" }}>
            ${e.amount.toFixed(2)}
          </div>
          <button
            style={{
              width: 24, height: 24,
              borderRadius: 6,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--sidebar-text-muted)",
              transition: "all 0.18s",
              flexShrink: 0,
            }}
            onClick={async () => {
              await deleteExpense(e.id);
              onDeleted();
            }}
            aria-label={`Delete ${e.category} expense`}
            id={`delete-expense-${e.id}`}
            onMouseEnter={(el) => { el.currentTarget.style.background = "rgba(239,68,68,0.15)"; el.currentTarget.style.color = "#ef4444"; }}
            onMouseLeave={(el) => { el.currentTarget.style.background = ""; el.currentTarget.style.color = "var(--sidebar-text-muted)"; }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}