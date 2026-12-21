import { motion } from "framer-motion";

export function SectionDivider() {
  return (
    <div className="relative h-14 sm:h-20 overflow-hidden">
      <motion.div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ background: "linear-gradient(90deg, transparent, rgba(212, 168, 83, 0.45), transparent)" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--primary)]/80"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.35 }}
      />
    </div>
  );
}
