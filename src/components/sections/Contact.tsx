import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiCheck, FiCopy, FiMail, FiSend } from "react-icons/fi";
import { SiViber, SiWhatsapp } from "react-icons/si";
import type { FormData, FormStatus } from "@/types";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  CONTACT_INFO,
  contactCards,
} from "@/data/contact";
import { FlipButton } from "@/components/ui/FlipButton";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { fadeUp } from "@/hooks/useTextReveal";

type ContactProps = {
  formData: FormData;
  formStatus: FormStatus;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onFieldChange: (field: keyof FormData, value: string) => void;
};

function buildInquiryText(formData: FormData) {
  const lines = [
    formData.name.trim() ? `Name: ${formData.name.trim()}` : null,
    formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
    formData.message.trim() || "Hi Sushan, I saw your portfolio and would like to connect!",
  ].filter(Boolean);
  return lines.join("\n");
}

export function Contact({ formData, formStatus, onSubmit, onFieldChange }: ContactProps) {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const copyValue = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const whatsappInquiryUrl = buildWhatsAppUrl(buildInquiryText(formData));
  const mailtoInquiryUrl = buildMailtoUrl(
    formData.name.trim() ? `Portfolio inquiry from ${formData.name.trim()}` : "Portfolio Inquiry",
    buildInquiryText(formData)
  );

  const primaryCards = contactCards.filter((c) => ["Email", "Phone", "Location"].includes(c.label));
  const instantChannels = contactCards.filter((c) =>
    ["WhatsApp", "Viber", "LinkedIn", "GitHub"].includes(c.label)
  );

  return (
    <section id="contact" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--primary)]/[0.02] to-transparent pointer-events-none" />
      <div className="mx-auto max-w-7xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight max-w-lg relative inline-block">
            Let&rsquo;s <span className="text-[var(--primary)]">build something</span> together
            <motion.span
              className="absolute -bottom-2 left-0 h-px bg-[var(--primary)]/40"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {primaryCards.map((card) => {
                const Icon = card.icon;
                const copyText =
                  card.label === "Email"
                    ? CONTACT_INFO.email
                    : card.label === "Phone"
                      ? CONTACT_INFO.phoneDisplay
                      : null;

                return (
                  <motion.div key={card.label} variants={staggerItem}>
                    <div className="card-hover flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] p-5">
                      {card.href ? (
                        <a href={card.href} className="flex min-w-0 flex-1 items-center gap-4 group">
                          <Icon className="text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors shrink-0" size={20} />
                          <div className="min-w-0">
                            <p className="text-xs uppercase tracking-wider text-[var(--muted)]">{card.label}</p>
                            <p className="mt-1 text-[15px] truncate group-hover:text-[var(--primary)] transition-colors">
                              {card.value}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex min-w-0 flex-1 items-center gap-4">
                          <div className="flex h-5 w-5 items-center justify-center shrink-0">
                            <span className="relative flex h-2.5 w-2.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                            </span>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-[var(--muted)]">{card.label}</p>
                            <p className="mt-1 text-[15px]">{card.value}</p>
                          </div>
                        </div>
                      )}

                      {copyText && (
                        <button
                          type="button"
                          onClick={() => copyValue(card.label, copyText)}
                          aria-label={`Copy ${card.label}`}
                          title={copiedLabel === card.label ? "Copied!" : `Copy ${card.label}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card-bg)] text-[var(--muted)] transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
                        >
                          {copiedLabel === card.label ? (
                            <FiCheck size={14} className="text-[var(--primary)]" />
                          ) : (
                            <FiCopy size={14} />
                          )}
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div variants={staggerItem}>
              <p className="text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
                Direct Messaging &amp; Socials
              </p>
              <div className="grid grid-cols-2 gap-3">
                {instantChannels.map((channel) => {
                  const Icon = channel.icon;
                  const isHttp = channel.href?.startsWith("http");
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={isHttp ? "_blank" : undefined}
                      rel={isHttp ? "noopener noreferrer" : undefined}
                      className="card-hover group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3.5 transition hover:border-[var(--primary)]/40"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                        <Icon size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--primary)] transition-colors truncate">
                          {channel.label}
                        </p>
                        <p className="text-[11px] text-[var(--muted)] truncate">
                          {channel.label === "Viber" || channel.label === "WhatsApp"
                            ? CONTACT_INFO.phoneDisplay
                            : channel.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <form onSubmit={onSubmit} className="grid gap-5" aria-label="Project inquiry form">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="sr-only" htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => onFieldChange("name", e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-4 text-[15px] text-[var(--text)] outline-none transition placeholder:text-[var(--text)]/40 focus:border-[var(--primary)]/50 focus:ring-1 focus:ring-[var(--primary)]/30"
                />
                <label className="sr-only" htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => onFieldChange("email", e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-4 text-[15px] text-[var(--text)] outline-none transition placeholder:text-[var(--text)]/40 focus:border-[var(--primary)]/50 focus:ring-1 focus:ring-[var(--primary)]/30"
                />
              </div>
              <label className="sr-only" htmlFor="contact-message">Project details</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => onFieldChange("message", e.target.value)}
                placeholder="Tell me about your project."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-4 text-[15px] text-[var(--text)] outline-none transition placeholder:text-[var(--text)]/40 focus:border-[var(--primary)]/50 focus:ring-1 focus:ring-[var(--primary)]/30 resize-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[var(--text)]/55">I&rsquo;ll respond within 24h</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-5 py-3 text-sm font-medium text-[var(--text)]/85 transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
                  >
                    <SiWhatsapp size={15} />
                    WhatsApp
                  </a>
                  <a
                    href={CONTACT_INFO.viberHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-5 py-3 text-sm font-medium text-[var(--text)]/85 transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
                  >
                    <SiViber size={15} />
                    Viber
                  </a>
                  <FlipButton
                    type="submit"
                    disabled={formStatus === "sending"}
                    front={
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0a0a0a]">
                        {formStatus === "sending" ? "Sending…" : "Send"}
                        <FiSend size={14} />
                      </span>
                    }
                    back={
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)]">
                        <FiArrowRight />
                        Submit
                      </span>
                    }
                  />
                </div>
              </div>
            </form>

            <AnimatePresence>
              {(formStatus === "sent" || formStatus === "error") && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border px-5 py-4 text-sm ${
                    formStatus === "sent"
                      ? "border-[var(--primary)]/20 bg-[var(--primary)]/5 text-[var(--primary)]"
                      : "border-red-400/20 bg-red-400/5 text-red-300"
                  }`}
                >
                  {formStatus === "sent" ? (
                    <p>Thanks! I&rsquo;ll get back to you within 24 hours.</p>
                  ) : (
                    <div className="space-y-3">
                      <p>
                        Email server delivery is currently unavailable. You can send your message instantly via WhatsApp, Viber, or your email app:
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={whatsappInquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary)]/35 bg-[var(--primary)]/10 px-3.5 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-[var(--primary)]/20 transition"
                        >
                          <SiWhatsapp size={13} />
                          Send via WhatsApp
                        </a>
                        <a
                          href={CONTACT_INFO.viberHref}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]/40 transition"
                        >
                          <SiViber size={13} />
                          Chat on Viber
                        </a>
                        <a
                          href={mailtoInquiryUrl}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]/40 transition"
                        >
                          <FiMail size={13} />
                          Open Email App
                        </a>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
