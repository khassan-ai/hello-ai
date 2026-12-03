import { DashboardCard, type CardAccent } from "@/components/dashboard-card";
import { ThemeToggle } from "@/components/theme-toggle";

const iconProps = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const cards: {
  title: string;
  description: string;
  tags: string[];
  accent: CardAccent;
  icon: React.ReactNode;
}[] = [
  {
    title: "Web Development",
    description:
      "Fast, accessible web apps built with modern frameworks, server rendering, and clean component design.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accent: "indigo",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 8h20M8 13l-2 2 2 2M16 13l2 2-2 2" />
      </svg>
    ),
  },
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile experiences with native performance, offline support, and polished interactions.",
    tags: ["React Native", "Expo", "iOS", "Android"],
    accent: "emerald",
    icon: (
      <svg {...iconProps}>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  {
    title: "AI Research",
    description:
      "Exploring large language models, agents, and retrieval systems, and turning experiments into real tools.",
    tags: ["LLMs", "Agents", "RAG", "Python"],
    accent: "fuchsia",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v2M12 19v2M5 12H3M21 12h-2" />
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <path d="M10 10h4v4h-4z" />
      </svg>
    ),
  },
  {
    title: "Desktop Development",
    description:
      "Native-feeling desktop apps for macOS, Windows, and Linux, built from a single typed codebase.",
    tags: ["Electron", "TypeScript", "Node.js", "Cross-platform"],
    accent: "amber",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-400/20 via-fuchsia-400/20 to-emerald-400/20 blur-3xl dark:from-indigo-500/15 dark:via-fuchsia-500/10 dark:to-emerald-500/10"
        aria-hidden="true"
      />

      <header className="relative border-b border-slate-200/80 bg-white/70 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white shadow">
              K
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">AI Developer Studio</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Dashboard
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Khaled&apos;s AI Developer Studio
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">
            One place for everything I&apos;m building across the web, mobile, and artificial
            intelligence.
          </p>
        </section>

        <section aria-label="Focus areas" className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ title, ...card }) => (
            <DashboardCard key={title} title={title} {...card} />
          ))}
        </section>
      </main>

      <footer className="relative border-t border-slate-200/80 py-6 text-center text-sm text-slate-500 dark:border-slate-800/80 dark:text-slate-500">
        Built with Next.js, TypeScript &amp; Tailwind CSS
      </footer>
    </div>
  );
}
