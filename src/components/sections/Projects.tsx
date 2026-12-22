import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiExternalLink, FiGithub, FiMaximize2 } from "react-icons/fi";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { FlipButton } from "@/components/ui/FlipButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { Lightbox } from "@/components/ui/Lightbox";
import { Modal } from "@/components/ui/Modal";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { fadeUp } from "@/hooks/useTextReveal";

const tagCounts = projects.reduce<Record<string, number>>((acc, p) => {
  p.tech.forEach((t) => {
    acc[t] = (acc[t] ?? 0) + 1;
  });
  return acc;
}, {});

const allTags = Object.keys(tagCounts).sort((a, b) => {
  const diff = (tagCounts[b] ?? 0) - (tagCounts[a] ?? 0);
  return diff !== 0 ? diff : a.localeCompare(b);
});
const categories = ["All", ...allTags];

type ProjectsProps = {
  onDiscussProject?: (projectTitle: string) => void;
};

export function Projects({ onDiscussProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.tech.includes(activeFilter));

  return (
    <section id="projects" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--card-bg)] blur-[120px] pointer-events-none" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight max-w-xl relative inline-block">
            Featured <span className="text-[var(--primary)]">projects</span>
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
          className="mt-10 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {categories.map((cat) => {
            const count = cat === "All" ? projects.length : (tagCounts[cat] ?? 0);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`rounded-full border px-4 py-1.5 text-[12px] font-medium transition-all ${
                  activeFilter === cat
                    ? "border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--primary)]/30 hover:text-[var(--text)]"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-[10px] font-mono tabular-nums opacity-70">
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-8 grid gap-10 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          key={activeFilter}
        >
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              variants={staggerItem}
            >
              <TiltCard intensity={4} className="card-hover group relative">
                <button
                  type="button"
                  aria-label={`Open a larger preview of ${project.title}`}
                  className="aspect-[16/10] w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] flex items-end p-5 overflow-hidden relative cursor-pointer text-left"
                  onClick={() => setLightbox({ src: project.image, title: project.title })}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} project by Sushan KC Khatri`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-65 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/80 via-transparent to-transparent" />
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg)]/75 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[var(--text)]/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white/80 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <FiMaximize2 size={13} />
                  </div>
                </button>

                <div className="mt-6">
                  <div className="flex items-center gap-3 text-xs text-[var(--muted)] mb-2">
                    <span className="text-[13px] font-mono tabular-nums text-[var(--primary)]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-[var(--primary)] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-7 text-[var(--text)]/70 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="text-[13px] text-[var(--muted)]">
                      <span className="text-[var(--primary)] font-medium">Challenge:</span> {project.challenge}
                    </p>
                    <p className="text-[13px] text-[var(--muted)]">
                      <span className="text-[var(--primary)] font-medium">Result:</span> {project.result}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <FlipButton
                      onClick={() => setSelectedProject(project)}
                      front={
                        <span className="inline-flex items-center gap-2 text-sm text-[var(--text)]/80 group-hover:text-[var(--text)] transition">
                          View Details
                          <FiArrowRight size={14} />
                        </span>
                      }
                      back={
                        <span className="inline-flex items-center gap-2 text-sm text-[var(--primary)]">
                          Case Study
                          <FiArrowRight size={14} />
                        </span>
                      }
                    />
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
                      >
                        <FiGithub size={14} />
                        Source Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
                      >
                        <FiExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Lightbox
        src={lightbox?.src ?? ""}
        alt={lightbox?.title ?? ""}
        open={!!lightbox}
        onClose={() => setLightbox(null)}
      />

      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ""}
        subtitle="Project Case Study"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] aspect-[16/9]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 px-3 py-1 text-xs font-medium text-[var(--primary)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="text-[15px] leading-7 text-[var(--text)]/80">
              {selectedProject.description}
            </p>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-wider text-[var(--primary)] mb-3">
                Key Highlights
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {selectedProject.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text)]/75 leading-6">
                    <FiCheck size={14} className="mt-1 shrink-0 text-[var(--primary)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">Challenge</p>
                <p className="mt-1.5 text-sm leading-6 text-[var(--text)]/75">{selectedProject.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">Outcome</p>
                <p className="mt-1.5 text-sm leading-6 text-[var(--text)]/75">{selectedProject.result}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] transition hover:brightness-110"
                >
                  <FiGithub size={15} />
                  View Source Code
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/40 px-5 py-2.5 text-sm font-medium text-[var(--primary)] transition hover:bg-[var(--primary)]/10"
                >
                  <FiExternalLink size={15} />
                  Live Demo
                </a>
              )}
              <a
                href="#contact"
                onClick={() => {
                  onDiscussProject?.(selectedProject.title);
                  setSelectedProject(null);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)]/85 transition hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
              >
                Discuss Similar Project
                <FiArrowRight size={14} />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
