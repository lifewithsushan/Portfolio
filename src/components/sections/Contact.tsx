import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiMail, FiPhone, FiSend } from "react-icons/fi";
import type { FormData, FormStatus } from "@/types";
import { FlipButton } from "@/components/ui/FlipButton";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { fadeUp } from "@/hooks/useTextReveal";

type ContactProps = {
  formData: FormData;
  formStatus: FormStatus;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onFieldChange: (field: keyof FormData, value: string) => void;
};

export function Contact({ formData, formStatus, onSubmit, onFieldChange }: ContactProps) {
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
          >
            <div className="space-y-4">
              <motion.div variants={staggerItem}>
                <a
                  href="mailto:mail@sushankckhatri.com.np"
                  className="card-hover flex items-center gap-4 rounded-2xl border border-[var(--border)] p-5"
                >
                  <FiMail className="text-[var(--muted)] shrink-0" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted)]">Email</p>
                    <p className="mt-1 text-[15px]">mail@sushankckhatri.com.np</p>
                  </div>
                </a>
              </motion.div>
              <motion.div variants={staggerItem}>
                <a href="tel:+9779769364562" className="card-hover flex items-center gap-4 rounded-2xl border border-[var(--border)] p-5">
                  <FiPhone className="text-[var(--muted)] shrink-0" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted)]">Phone</p>
                    <p className="mt-1 text-[15px]">9769364562</p>
                  </div>
                </a>
              </motion.div>
              <motion.div variants={staggerItem}>
                <div className="card-hover flex items-center gap-4 rounded-2xl border border-[var(--border)] p-5">
                  <div className="flex h-5 w-5 items-center justify-center shrink-0">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[var(--muted)]">Location</p>
                    <p className="mt-1 text-[15px]">Satdobato, Lalitpur, Nepal</p>
                  </div>
                </div>
              </motion.div>
            </div>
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
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-[var(--text)]/55">I&rsquo;ll respond within 24h</p>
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
            </form>

            <AnimatePresence>
              {(formStatus === "sent" || formStatus === "error") && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border px-5 py-3.5 text-sm ${formStatus === "sent" ? "border-[var(--primary)]/20 bg-[var(--primary)]/5 text-[var(--primary)]" : "border-red-400/20 bg-red-400/5 text-red-300"}`}
                >
                  {formStatus === "sent"
                    ? "Thanks! I’ll get back to you within 24 hours."
                    : "Your message could not be sent. Please try again or email me directly."}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
