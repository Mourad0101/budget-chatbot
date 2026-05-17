from database import get_connection

def add_expense(data):
    conn = get_connection()
    cur = conn.execute(
        "INSERT INTO expenses (amount, category, date, description) VALUES (?,?,?,?)",
        (data.amount, data.category, data.date, data.description)
    )
    conn.commit()
    conn.close()
    return {"id": cur.lastrowid, **data.model_dump()}

def get_all_expenses():
    conn = get_connection()
    rows = conn.execute("SELECT * FROM expenses ORDER BY date DESC").fetchall()
    conn.close()
    return [dict(r) for r in rows]

def delete_expense(expense_id: int):
    conn = get_connection()
    conn.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
    conn.commit()
    conn.close()
    return {"deleted": expense_id}

def summarize_expenses(expenses):
    if not expenses:
        return "No expenses recorded yet."
    total = sum(e["amount"] for e in expenses)
    by_cat = {}
    for e in expenses:
        by_cat[e["category"]] = by_cat.get(e["category"], 0) + e["amount"]
    breakdown = ", ".join(f'{k}: ${v:.2f}' for k, v in by_cat.items())
    return f"Total spent: ${total:.2f}. Breakdown by category: {breakdown}."