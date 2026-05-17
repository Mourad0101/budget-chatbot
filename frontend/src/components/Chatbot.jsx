import { useState, useRef, useEffect, useCallback } from "react";
import { askChatbot } from "../api";

const SUGGESTIONS = [
  "How can I reduce my spending?",
  "What's my biggest expense category?",
  "Am I saving enough each month?",
  "Give me a weekly budget plan",
];

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chatbot({
  conversation,
  onUpdateMeta,
  onToggleSidebar,
  sidebarOpen,
  expenses,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  /* Auto-scroll to bottom on new messages */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  /* Auto-resize textarea */
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [input]);

  const send = useCallback(
    async (text) => {
      const msg = (text ?? input).trim();
      if (!msg || loading) return;

      const userMsg = { role: "user", text: msg, time: new Date() };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setLoading(true);

      /* Update conversation metadata with first message */
      if (messages.length === 0) {
        onUpdateMeta(
          conversation.id,
          msg.slice(0, 36) + (msg.length > 36 ? "…" : ""),
          msg.slice(0, 50)
        );
      }

      try {
        const res = await askChatbot(msg);
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: res.reply, time: new Date() },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: "Sorry, I couldn't connect to the advisor. Please try again.",
            time: new Date(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading, messages.length, conversation.id, onUpdateMeta]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        send();
      }
    },
    [send]
  );

  const hasExpenses = expenses.length > 0;
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <>
      {/* ── Header ── */}
      <header className="chat-header">
        <button
          className="header-toggle-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          id="header-toggle-btn"
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <span className="chat-header-title" id="chat-title">
          {conversation.title}
        </span>

        <div className="chat-header-badge">
          <div className="chat-header-badge-dot" />
          <span className="chat-header-badge-text">AI Online</span>
        </div>
      </header>

      {/* ── Messages ── */}
      <div className="messages-area" id="messages-area" role="log" aria-live="polite">
        <div className="messages-inner">
          {messages.length === 0 ? (
            /* ── Empty / welcome state ── */
            <div className="empty-state">
              <div className="empty-state-icon">💬</div>
              <h2 className="empty-state-title">Your Financial Advisor</h2>
              <p className="empty-state-sub">
                {hasExpenses
                  ? `You've recorded $${total.toFixed(2)} in expenses. Ask me anything about your budget!`
                  : "Ask me anything about budgeting, saving, or your finances. Add expenses from the sidebar to get personalized advice."}
              </p>
              <div className="suggestion-chips">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    className="suggestion-chip"
                    onClick={() => send(s)}
                    id={`suggestion-${s.slice(0, 20).replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* ── Messages: spacer pushes them to the bottom ── */
            <>
              <div style={{ flex: 1 }} />
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`message-row ${m.role}`}
                  id={`message-${i}`}
                >
                  <div className="message-avatar">
                    {m.role === "bot" ? "🤖" : "👤"}
                  </div>
                  <div className="message-bubble-wrap">
                    <div className="message-sender">
                      {m.role === "bot" ? "Budget AI" : "You"}
                    </div>
                    <div className="message-bubble">{m.text}</div>
                    <div className="message-time">{formatTime(m.time)}</div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="typing-row" id="typing-indicator">
                  <div className="message-avatar" style={{ background: "linear-gradient(135deg, #1d4ed8, #7c3aed)" }}>
                    🤖
                  </div>
                  <div className="typing-bubble">
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </>
          )}
        </div>
      </div>

      {/* ── Input bar ── */}
      <div className="input-bar-wrapper">
        <div className="input-bar" id="chat-input-bar">
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={input}
            rows={1}
            placeholder="Ask for financial advice… (Shift+Enter for new line)"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Chat input"
          />
          <button
            className="send-btn"
            onClick={() => send()}
            disabled={!input.trim() || loading}
            aria-label="Send message"
            id="send-btn"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <p className="input-footer">
          Powered by Groq · LLaMA 3.1 · Responses may not always be accurate
        </p>
      </div>
    </>
  );
}