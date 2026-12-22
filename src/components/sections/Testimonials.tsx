import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { testimonials } from "@/data/testimonials";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { fadeUp } from "@/hooks/useTextReveal";

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-[var(--primary)]/2 blur-[120px] pointer-events-none" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight relative inline-block">
            What people <span className="text-[var(--primary)]">say</span>
            <motion.span
              className="absolute -bottom-2 left-0 h-px bg-[var(--primary)]/40"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </h2>
        </motion.div>

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {testimonials.map((item) => {
            const [shortRole, ...orgParts] = item.role.split(",");
            const org = orgParts.join(",").trim();
            return (
              <motion.figure
                key={item.name}
                variants={staggerItem}
                className="card-hover relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-7 flex flex-col h-full before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[var(--primary)]/40 before:to-transparent"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-6 font-serif text-7xl leading-none text-[var(--primary)]/12"
                >
                  &ldquo;
                </span>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} size={14} className="fill-[var(--primary)] text-[var(--primary)]" />
                    ))}
                  </div>
                  <span className="rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/8 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--primary)]">
                    {shortRole}
                  </span>
                </div>
                <blockquote className="relative z-10 text-[15px] leading-7 text-[var(--text)]/82 flex-1">
                  &ldquo;{item.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[var(--border)] pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--primary)]/35 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/5 text-[12px] font-bold tracking-wider text-[var(--primary)]">
                    {getInitials(item.name)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">{item.name}</p>
                    <p className="text-xs text-[var(--muted)]">{org || item.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
