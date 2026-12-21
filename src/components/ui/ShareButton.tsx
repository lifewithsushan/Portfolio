import { useState } from "react";
import { FiCheck, FiShare2 } from "react-icons/fi";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Sushan KC Khatri - Portfolio",
          text: "Full Stack Developer & AI/ML Engineer",
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard only if share wasn't aborted
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Portfolio link copied" : "Share portfolio"}
      className="fixed bottom-4 left-[4.25rem] sm:bottom-6 sm:left-20 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-control)] backdrop-blur-md text-[var(--muted)] shadow-lg transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
      title={copied ? "Link copied!" : "Share portfolio"}
    >
      {copied ? <FiCheck size={16} className="text-[var(--primary)]" /> : <FiShare2 size={16} />}
    </button>
  );
}
