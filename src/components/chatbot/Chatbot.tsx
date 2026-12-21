import { type KeyboardEvent, useState, useRef, useEffect } from "react";
import { FiMessageSquare, FiSend, FiX } from "react-icons/fi";

type Message = {
  from: "bot" | "user";
  text: string;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Typing">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "0ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "150ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text)]/50" style={{ animationDelay: "300ms" }} />
    </span>
  );
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hey there! I manage everything about Sushan — skills, projects, experience, education, certifications, contact, and more. What would you like to know?" },
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const submit = async () => {
    const t = input.trim();
    if (!t || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: t }]);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: t }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setMessages((prev) => [...prev, { from: "bot", text: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { from: "bot", text: "Sorry, I'm having trouble connecting. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="AI Assistant chat"
          className="w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border)] shadow-2xl bg-[var(--surface-elevated)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[var(--primary)]">AI Assistant</p>
              <p className="mt-1 text-sm font-medium text-[var(--text)]">Ask about Sushan</p>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--primary)]/30 hover:text-[var(--text)]"
            >
              <FiX size={14} />
            </button>
          </div>

          <div className="max-h-[min(320px,50dvh)] space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-6 ${
                  msg.from === "bot"
                    ? "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)]/85"
                    : "ml-auto bg-[var(--primary)]/15 text-[var(--primary)]"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="max-w-[88%] rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--text)]/80">
                <TypingDots />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-[var(--border)] p-4">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-1.5 focus-within:border-[var(--primary)]/40">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") { e.preventDefault(); submit(); }
                }}
                aria-label="Ask a question about Sushan"
                placeholder="Ask me anything..."
                disabled={loading}
                className="w-full bg-transparent px-3 py-2 text-sm outline-none text-[var(--text)] placeholder:text-[var(--text)]/45 disabled:opacity-50"
              />
              <button
                type="button"
                aria-label="Send message"
                onClick={submit}
                disabled={loading || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-[#0a0a0a] transition hover:brightness-110 disabled:opacity-50"
              >
                <FiSend size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "Close AI assistant chat" : "Open AI assistant chat"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flip-btn group"
        style={{ perspective: "600px" }}
      >
        <div
          className="flip-btn-inner relative"
          style={{ transformStyle: "preserve-3d", transition: "transform 0.5s" }}
        >
          <div
            className="flip-btn-front flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[#0a0a0a] shadow-lg"
            style={{ backfaceVisibility: "hidden" }}
          >
            <FiMessageSquare />
            {open ? "Close" : "Chat"}
          </div>
          <div
            aria-hidden="true"
            className="flip-btn-back absolute inset-0 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-control)] px-5 py-3 text-sm font-medium text-[var(--text)]"
            style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
          >
            {open ? "Hide" : "Ask me"}
          </div>
        </div>
      </button>
    </div>
  );
}
