import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiMaximize2 } from "react-icons/fi";
import { FlipButton } from "@/components/ui/FlipButton";
import { Lightbox } from "@/components/ui/Lightbox";
import { journey } from "@/data/about";
import { skills } from "@/data/skills";
import { galleryPhotos, PRIMARY_PORTRAIT, type GalleryPhoto } from "@/data/photos";
import { useProgressBar } from "@/hooks/useProgressBar";
import { useCountUp } from "@/hooks/useCountUp";
import { fadeUp } from "@/hooks/useTextReveal";
import { RevealWords } from "@/components/ui/RevealWords";

const process = [
  { step: "01", title: "Research & Strategy", label: "Understanding", pct: 30 },
  { step: "02", title: "Build & Execute", label: "Development", pct: 70 },
  { step: "03", title: "Test & Deliver", label: "QA & Launch", pct: 100 },
];

const topSkills = [...skills].sort((a, b) => b.level - a.level).slice(0, 6);

const floatingBadgePositions: React.CSSProperties[] = [
  { top: "6%", right: "-6%" },
  { top: "32%", right: "-8%" },
  { top: "58%", right: "-6%" },
  { bottom: "10%", left: "-6%" },
  { bottom: "36%", left: "-8%" },
  { bottom: "62%", left: "-6%" },
];

function StatItem({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { ref, display } = useCountUp({ end, duration: 1600, suffix });
  return (
    <div ref={ref} className="text-center">
      <span className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-[var(--primary)]">
        {display}
      </span>
      <p className="text-[11px] text-[var(--muted)] mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
}

function ProcessBar({ step, title, label, pct }: { step: string; title: string; label: string; pct: number }) {
  const { ref, filled } = useProgressBar();
  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-4">
          <span className="text-sm font-mono text-[var(--text)]/55">{step}</span>
          <div>
            <p className="text-[15px] font-medium">{title}</p>
            <p className="text-xs text-[var(--muted)] mt-0.5">{label}</p>
          </div>
        </div>
        <span className="text-sm text-[var(--text)]/55">{pct}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-bar-fill" style={{ width: filled ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}

export function About() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="about" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--primary)]/3 blur-[120px] pointer-events-none" />
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full max-w-[380px] mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[var(--primary)]/15 to-transparent blur-md" />
              <div className="absolute -inset-2 rounded-3xl border border-[var(--primary)]/10" />
              <motion.div
                className="relative rounded-3xl overflow-hidden border border-[var(--border)] aspect-[4/5]"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/60 to-transparent z-10" />
                <img
                  src={PRIMARY_PORTRAIT.src}
                  alt={PRIMARY_PORTRAIT.alt}
                  width={PRIMARY_PORTRAIT.width}
                  height={PRIMARY_PORTRAIT.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>

              {topSkills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  className="hidden md:block absolute z-20 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] backdrop-blur-xl px-3 py-2 shadow-xl"
                  style={floatingBadgePositions[i]}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.3 }}
                  whileHover={{ scale: 1.06, borderColor: "rgba(212,168,83,0.4)" }}
                >
                  <span className="text-xs font-medium whitespace-nowrap text-[var(--text)]">{skill.name}</span>
                  <span className="text-[11px] text-[var(--primary)] ml-1.5">{skill.level}%</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-[380px] mx-auto md:hidden">
              {topSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2"
                >
                  <span className="text-xs font-medium text-[var(--text)] truncate">{skill.name}</span>
                  <span className="text-[11px] text-[var(--primary)] ml-1.5 shrink-0">{skill.level}%</span>
                </div>
              ))}
            </div>

            <motion.div
              className="mt-8 sm:mt-10 flex justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <FlipButton
                href="#contact"
                front={
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)]/85">
                    Work With Me
                    <FiArrowRight />
                  </span>
                }
                back={
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 px-6 py-3 text-sm font-medium text-[var(--primary)]">
                    Let&rsquo;s Talk
                  </span>
                }
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <motion.h2
              className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight relative inline-block"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.1 }}
            >
              Building digital <span className="text-[var(--primary)]">experiences</span>
              <br />
              that matter
              <motion.span
                className="absolute -bottom-2 left-0 h-px bg-[var(--primary)]/40"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </motion.h2>
            <motion.p
              className="mt-6 text-[15px] sm:text-base leading-8 text-[var(--text)]/70 max-w-lg"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              <RevealWords
                text="I specialize in building scalable SaaS platforms, logistics systems, and AI-powered web applications using React, FastAPI, PostgreSQL, and Docker. I enjoy solving complex backend problems while creating intuitive user experiences. Every project is an opportunity to deliver real impact."
                delay={0.2}
              />
            </motion.p>

            <motion.div
              className="mt-12 grid grid-cols-3 gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.3 }}
            >
              <StatItem end={3} suffix="+" label="Years of Experience" />
              <StatItem end={skills.length} suffix="" label="Technologies Mastered" />
              <StatItem end={15} suffix="+" label="Projects Delivered" />
            </motion.div>

            <motion.div
              className="mt-14"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              <span className="section-number">Process</span>
              <div className="mt-5 space-y-8">
                {process.map((p) => (
                  <ProcessBar key={p.step} {...p} />
                ))}
              </div>
            </motion.div>

            <motion.div
              className="mt-14"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              <span className="section-number">Journey</span>
              <div className="relative mt-6">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-[var(--border)]" />
                <div className="space-y-8">
                  {journey.map((j, i) => (
                    <motion.div
                      key={j.year}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.45 }}
                      className="relative pl-9"
                    >
                      <motion.div
                        className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full border-2 border-[var(--primary)]/40 bg-[var(--bg)] flex items-center justify-center"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.1, type: "spring" }}
                      >
                        <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                      </motion.div>
                      <span className="text-xs font-mono text-[var(--primary)]/85 font-medium">{j.year}</span>
                      <p className="text-[15px] font-medium mt-1">{j.title}</p>
                      <p className="text-sm text-[var(--muted)] mt-1.5 leading-6">{j.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="section-number">Gallery</span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold">
                More photos of <span className="text-[var(--primary)]">Sushan KC Khatri</span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {galleryPhotos.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]"
              >
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`View larger photo: ${photo.alt}`}
                  className="relative block w-full aspect-[4/5] overflow-hidden cursor-pointer text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    title={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: photo.objectPosition ?? "top" }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white/85 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <FiMaximize2 size={12} />
                  </span>
                </button>
                <figcaption className="absolute inset-x-0 bottom-0 px-3 py-2.5 pointer-events-none text-[11px] font-medium text-white/90 leading-snug">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </motion.div>
      </div>

      <Lightbox
        src={activePhoto?.src ?? ""}
        alt={activePhoto?.alt ?? ""}
        open={Boolean(activePhoto)}
        onClose={() => setActivePhoto(null)}
      />
    </section>
  );
}
