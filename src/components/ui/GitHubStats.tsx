import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGitBranch, FiStar, FiExternalLink, FiUsers } from "react-icons/fi";
import { CONTACT_INFO } from "@/data/contact";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { staggerContainer, staggerItem } from "@/hooks/useAnimateInView";
import { fadeUp } from "@/hooks/useTextReveal";
import type { GitHubRepo } from "@/types";

const GITHUB_USERNAME = "lifewithsushan";
const CACHE_KEY = `gh_stats_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 10 * 60 * 1000;

const languageColors: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Shell: "#89E051",
  Dockerfile: "#384D54",
  "Jupyter Notebook": "#DA5B0B",
};

type CachedGitHubData = {
  timestamp: number;
  repos: GitHubRepo[];
  totalStars: number;
  publicRepos: number;
  followers: number;
};

type RawGitHubRepo = {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
};

export function GitHubStats() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [totalStars, setTotalStars] = useState(0);
  const [publicRepos, setPublicRepos] = useState(0);
  const [followers, setFollowers] = useState(0);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached: CachedGitHubData = JSON.parse(raw);
        if (Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.repos)) {
          setRepos(cached.repos);
          setTotalStars(cached.totalStars);
          setPublicRepos(cached.publicRepos);
          setFollowers(cached.followers);
          return;
        }
      }
    } catch {
      // sessionStorage unavailable
    }

    const controller = new AbortController();

    Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, {
        signal: controller.signal,
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        signal: controller.signal,
      }),
    ])
      .then(async ([reposRes, userRes]) => {
        if (!reposRes.ok) return;
        const data: unknown = await reposRes.json();
        if (!Array.isArray(data)) return;

        const mapped: GitHubRepo[] = (data as RawGitHubRepo[]).map((r) => ({
          name: r.name,
          description: r.description || "No description provided yet.",
          stars: r.stargazers_count,
          forks: r.forks_count,
          language: r.language || "N/A",
          url: r.html_url,
        }));
        const starsSum = mapped.reduce((s, r) => s + r.stars, 0);

        let repoCount = mapped.length;
        let followerCount = 0;
        if (userRes.ok) {
          const profile = (await userRes.json()) as {
            public_repos?: number;
            followers?: number;
          };
          if (typeof profile.public_repos === "number") repoCount = profile.public_repos;
          if (typeof profile.followers === "number") followerCount = profile.followers;
        }

        setRepos(mapped);
        setTotalStars(starsSum);
        setPublicRepos(repoCount);
        setFollowers(followerCount);

        try {
          const payload: CachedGitHubData = {
            timestamp: Date.now(),
            repos: mapped,
            totalStars: starsSum,
            publicRepos: repoCount,
            followers: followerCount,
          };
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Silently skip when offline or rate-limited
      });

    return () => controller.abort();
  }, []);

  if (repos.length === 0) return null;

  return (
    <>
      <SectionDivider />
      <section id="github" className="px-6 sm:px-8 py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[var(--primary)]/2 blur-[120px] pointer-events-none" />
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="text-[clamp(2rem,5.5vw,4rem)] mt-4 leading-tight relative inline-block">
              Open <span className="text-[var(--primary)]">source</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-px bg-[var(--primary)]/40"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <FiStar size={14} className="text-[var(--primary)]" />
                {totalStars} stars (recent)
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <FiGitBranch size={14} className="text-[var(--primary)]" />
                {publicRepos} public repos
              </span>
              {followers > 0 && (
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <FiUsers size={14} className="text-[var(--primary)]" />
                  {followers} followers
                </span>
              )}
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--primary)] hover:underline"
              >
                View GitHub Profile <FiExternalLink size={13} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {repos.map((repo) => {
              const dotColor = languageColors[repo.language] ?? "#d4a853";
              return (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={staggerItem}
                  className="card-hover group rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-5 flex flex-col h-full"
                >
                  <div className="flex items-start justify-between gap-3 flex-1">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-semibold truncate group-hover:text-[var(--primary)] transition-colors">
                        {repo.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[var(--muted)] line-clamp-2 leading-relaxed">
                        {repo.description}
                      </p>
                    </div>
                    <FiExternalLink
                      size={14}
                      className="mt-1 shrink-0 text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors"
                    />
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-4 text-xs text-[var(--muted)] tabular-nums">
                    {repo.language !== "N/A" && (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <FiStar size={12} /> {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiGitBranch size={12} /> {repo.forks}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
