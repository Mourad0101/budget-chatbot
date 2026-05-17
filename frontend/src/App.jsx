import { useEffect, useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import Chatbot from "./components/Chatbot";
import ExpenseForm from "./components/ExpenseForm";
import { getExpenses } from "./api";
import "./App.css";

const DEFAULT_CONV = () => ({
  id: Date.now(),
  title: "New Chat",
  preview: "Ask me anything about your budget…",
});

function loadConversations() {
  try {
    const stored = localStorage.getItem("budget-conversations");
    if (stored) return JSON.parse(stored);
  } catch {
    /* ignore */
  }
  return [DEFAULT_CONV()];
}

function saveConversations(list) {
  try {
    localStorage.setItem("budget-conversations", JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [refreshTick, setRefreshTick] = useState(0);

  const [conversations, setConversations] = useState(loadConversations);
  const [activeConvId, setActiveConvId] = useState(() => loadConversations()[0]?.id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  /* ── Expense loading ── */
  useEffect(() => {
    getExpenses().then((data) => setExpenses(data));
  }, [refreshTick]);

  const triggerRefresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  /* ── Conversation helpers ── */
  const newChat = useCallback(() => {
    const conv = DEFAULT_CONV();
    setConversations((prev) => {
      const updated = [conv, ...prev];
      saveConversations(updated);
      return updated;
    });
    setActiveConvId(conv.id);
  }, []);

  const selectConv = useCallback((id) => setActiveConvId(id), []);

  const updateConvMeta = useCallback((id, title, preview) => {
    setConversations((prev) => {
      const updated = prev.map((c) =>
        c.id === id ? { ...c, title, preview } : c
      );
      saveConversations(updated);
      return updated;
    });
  }, []);

  const activeConv =
    conversations.find((c) => c.id === activeConvId) ?? conversations[0];

  return (
    <div className="app-layout">
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        conversations={conversations}
        activeConvId={activeConvId}
        onNewChat={newChat}
        onSelectConv={selectConv}
        expenses={expenses}
        onAddExpense={() => setModalOpen(true)}
        onExpenseDeleted={triggerRefresh}
      />

      <main className="main-area">
        <Chatbot
          key={activeConvId}
          conversation={activeConv}
          onUpdateMeta={updateConvMeta}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          sidebarOpen={sidebarOpen}
          expenses={expenses}
        />
      </main>

      {modalOpen && (
        <ExpenseForm
          onClose={() => setModalOpen(false)}
          onAdded={() => {
            triggerRefresh();
            setModalOpen(false);
          }}
        />
      )}
    </div>
  );
}