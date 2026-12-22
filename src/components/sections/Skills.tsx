import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { Marquee } from "@/components/ui/Marquee";

const categories = [...new Set(skills.map((s) => s.category))];

const marqueeItems = skills.map((s) => ({
  name: s.name,
  icon: <s.icon size={16} />,
  color: s.color,
}));

function SkillRow({ skill, index }: { skill: typeof skills[number]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/row rounded-xl border border-transparent px-2.5 py-2 -mx-2.5 transition-colors hover:border-[var(--border)] hover:bg-[var(--bg)]/40"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.25 }}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <motion.span
            className="inline-flex shrink-0"
            style={{ color: skill.color }}
            animate={hovered ? { scale: 1.18, rotate: [0, -6, 6, 0] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Icon size={16} />
          </motion.span>
          <span className="text-[13.5px] font-medium text-[var(--text)]/90 truncate">
            {skill.name}
          </span>
        </div>
        <span className="text-[11px] font-mono tabular-nums text-[var(--muted)] group-hover/row:text-[var(--primary)] transition-colors">
          {skill.level}%
        </span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: skill.color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 + index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-[var(--primary)]/2 blur-[100px] pointer-events-none" />
      <div className="mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight max-w-xl relative inline-block">
            Tools &amp; technologies I <span className="text-[var(--primary)]">work with</span>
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
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {categories.map((cat) => {
            const catSkills = skills.filter((s) => s.category === cat);
            return (
              <motion.div
                key={cat}
                variants={staggerItem}
                className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-[var(--border)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
                    {cat}
                  </p>
                  <span className="text-[11px] font-mono tabular-nums text-[var(--muted)]">
                    {catSkills.length} {catSkills.length === 1 ? "skill" : "skills"}
                  </span>
                </div>
                <div className="space-y-3">
                  {catSkills.map((skill, i) => (
                    <SkillRow key={skill.name} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-number">Tech Stack</span>
          <div className="mt-6">
            <Marquee items={marqueeItems} speed={32} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
