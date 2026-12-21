import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    title: "How I Built an EV Air Quality Analysis Tool with Python",
    date: "Dec 2024",
    readTime: "4 min read",
    summary: "A deep dive into cleaning 10,000+ air quality records, correlating EV adoption data with PM2.5 readings, and building visual dashboards for policymakers.",
    tags: ["Python", "Data Analysis", "Pandas"],
    content: [
      "Air pollution in Kathmandu Valley fluctuates sharply by season, traffic density, and monitoring station location. When I set out to evaluate whether electric vehicle adoption was measurably affecting PM2.5 levels, raw sensor exports came with missing timestamps, duplicate rows, and inconsistent units.",
      "Using Python, Pandas, and NumPy, I built a reproducible cleaning pipeline that normalized timestamps, interpolated short sensor gaps without distorting peak events, and aligned municipal EV registration datasets against station-level particulate readings.",
      "Visualizing the merged time series in Matplotlib revealed a 6.8% PM2.5 reduction across corridors with higher EV adoption rates—turning noisy CSV logs into an interpretable policy brief.",
    ],
  },
  {
    title: "Teaching Python to 200+ Students: Lessons Learned",
    date: "Oct 2024",
    readTime: "3 min read",
    summary: "What teaching programming at Arniko International Academy taught me about communication, patience, and breaking down complex concepts into digestible pieces.",
    tags: ["Teaching", "Python", "Mentorship"],
    content: [
      "Writing code that works is one skill; explaining why it works to someone seeing loops and functions for the first time is completely different. Teaching computer science at Arniko International Academy forced me to question assumptions I no longer noticed.",
      "Students learn fastest when abstract syntax connects to something tangible—small CLI calculators, grade trackers, or simple file-based games—before jumping into theory. Debugging together in live lab sessions also normalized making mistakes as part of engineering.",
      "Those habits carry directly into team engineering: clearer documentation, more thoughtful code reviews, and better communication with non-technical stakeholders.",
    ],
  },
  {
    title: "From Sales to Code: My Journey into Full Stack Development",
    date: "Aug 2024",
    readTime: "3 min read",
    summary: "How my background in technical sales at The IT Company gave me a unique perspective on building software that actually solves real business problems.",
    tags: ["Career", "Full Stack", "React"],
    content: [
      "Before shipping full-stack applications, I worked as a customer sales representative at The IT Company in Lalitpur. Every day involved listening to what customers struggled with and translating technical product specs into outcomes they cared about.",
      "When I transitioned into software engineering with React, TypeScript, and FastAPI, that habit stayed with me: start with the workflow bottleneck, keep the UI unambiguous, and measure success by how easily a real person can complete the task.",
      "Understanding both business requirements and backend architecture bridges the gap between 'technically impressive' and genuinely useful products.",
    ],
  },
  {
    title: "Building a Banking System with Python: A CLI Case Study",
    date: "Jun 2024",
    readTime: "4 min read",
    summary: "Exploring file-based persistence, OOP design patterns, and transaction integrity while building a CLI banking application from scratch.",
    tags: ["Python", "OOP", "CLI"],
    content: [
      "To practice object-oriented architecture without leaning on an external database, I designed a command-line banking application supporting five distinct account types, balance inquiries, deposits, withdrawals, and structured audit trails.",
      "One key challenge was ensuring file-based persistence stayed consistent when invalid operations occurred. Wrapping state updates with validation guards, defensive error handling, and append-only transaction logs prevented partial writes.",
      "Testing across 1,000+ simulated transactions confirmed zero data corruption and reinforced how much reliability depends on clean domain boundaries.",
    ],
  },
  {
    title: "Why Every Developer Should Learn Data Analytics",
    date: "Apr 2024",
    readTime: "3 min read",
    summary: "Understanding data is a superpower for developers. Here's how learning Pandas and statistical analysis changed the way I approach problems.",
    tags: ["Data", "Analytics", "Career"],
    content: [
      "Modern web applications constantly generate behavioral, operational, and performance data. Developers who know how to explore datasets directly—not just store them—can diagnose anomalies, design smarter schemas, and spot product opportunities faster.",
      "Learning Pandas and exploratory data analysis taught me to verify hypotheses with distributions and edge cases rather than intuition alone, whether optimizing an API query or interpreting user funnels.",
      "Even if your primary role is backend or frontend engineering, basic fluency in data analytics makes every system you build more measurable and resilient.",
    ],
  },
];
