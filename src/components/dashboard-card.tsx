import type { ReactNode } from "react";

export type CardAccent = "indigo" | "emerald" | "fuchsia" | "amber";

// Full class names are listed so Tailwind can find them at build time.
const accents: Record<CardAccent, { icon: string; bar: string; tag: string }> = {
  indigo: {
    icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    bar: "from-indigo-500 to-sky-500",
    tag: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  },
  emerald: {
    icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
    bar: "from-emerald-500 to-teal-500",
    tag: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  },
  fuchsia: {
    icon: "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
    bar: "from-fuchsia-500 to-violet-500",
    tag: "bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-500/10 dark:text-fuchsia-300",
  },
  amber: {
    icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
    bar: "from-amber-500 to-orange-500",
    tag: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  },
};

type DashboardCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  tags: string[];
  accent: CardAccent;
};

export function DashboardCard({ title, description, icon, tags, accent }: DashboardCardProps) {
  const a = accents[accent];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/40">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${a.bar}`} aria-hidden="true" />

      <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${a.icon}`}>
        {icon}
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
        {tags.map((tag) => (
          <li key={tag} className={`rounded-full px-3 py-1 text-xs font-medium ${a.tag}`}>
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
