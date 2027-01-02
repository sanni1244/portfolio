"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  CirclePlay,
  Database,
  FileText,
  GraduationCap,
  LayoutGrid,
  Mail,
  MapPin,
  Palette,
  PenTool,
  Pencil,
  Server,
  ShieldCheck,
  Trash2,
  Wrench,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import type { Profile, Project } from "./types";
import {
  DEFAULT_INTRO,
  DEFAULT_LINKEDIN,
  EDUCATION,
  EXPERIENCE,
  HIGHLIGHTS,
  LOCATION,
  OTHER_ROLES,
  REPO_SHOTS,
  SHOTS,
  STACK,
  STATS,
  SUMMARIES,
  hostOf,
  splitList,
} from "./content";

const EASE = [0.22, 1, 0.36, 1] as const;

type IconComponent = React.ComponentType<{ className?: string }>;
type LinkItem = { href: string; label: string; icon: IconComponent };

export function Reveal({
  children,
  delay = 0,
  className,
  instant = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  instant?: boolean;
}) {
  // Above the fold: show straight away, without waiting for JavaScript to load.
  if (instant) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080a]";

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-300">
      <span className="text-zinc-500">{index}</span>
      <span className="h-px w-8 bg-teal-300/40" aria-hidden />
      {children}
    </p>
  );
}

function initialsOf(name?: string) {
  return (name || "Sanni Opeyemi")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/* ------------------------------------------------------------------ Nav */

export function Nav({ profile, adminSlot }: { profile: Profile; adminSlot: React.ReactNode }) {
  const links = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0c0d10]/75 py-2 pl-2.5 pr-2 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
      >
        <a href="#top" className={`flex items-center gap-2.5 rounded-full pr-2 ${focusRing}`}>
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-teal-200 via-teal-300 to-cyan-500 text-[13px] font-bold tracking-tight text-black">
            {initialsOf(profile.name)}
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">{profile.name || "Sanni Opeyemi"}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`rounded-full px-4 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white ${focusRing}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          {adminSlot}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-teal-200 ${focusRing}`}
            >
              Résumé
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}

/* ----------------------------------------------------------------- Hero */

function SocialLinks({ profile, size = "md" }: { profile: Profile; size?: "md" | "lg" }) {
  const linkedin = profile.linkedin || DEFAULT_LINKEDIN;
  const items: LinkItem[] = [];
  if (profile.github) items.push({ href: profile.github, label: "GitHub", icon: FaGithub });
  if (linkedin) items.push({ href: linkedin, label: "LinkedIn", icon: FaLinkedinIn });
  if (profile.twitter) items.push({ href: profile.twitter, label: "X (Twitter)", icon: FaXTwitter });

  const box = size === "lg" ? "size-12" : "size-11";

  return (
    <div className="flex items-center gap-2">
      {items.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={`grid ${box} place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-white ${focusRing}`}
        >
          <Icon className="size-[18px]" aria-hidden />
        </a>
      ))}
    </div>
  );
}

function CodeCard({ profile }: { profile: Profile }) {
  const stack = splitList(profile.skills).slice(0, 3);
  const role = [profile.title, profile.subtitle].filter(Boolean).join(" ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <div className="w-[290px] rounded-2xl border border-white/10 bg-[#0d0f13]/90 p-4 font-mono text-[12.5px] leading-relaxed shadow-2xl backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-zinc-500">about.ts</span>
      </div>
      <p>
        <span className="text-violet-300">const</span> <span className="text-sky-300">me</span> <span className="text-zinc-500">=</span> {"{"}
      </p>
      <p className="pl-4">
        <span className="text-zinc-400">role:</span> <span className="text-teal-200">{`"${role || "Full Stack Developer"}"`}</span>,
      </p>
      <p className="pl-4">
        <span className="text-zinc-400">stack:</span> [
        {stack.map((s, i) => (
          <span key={s}>
            <span className="text-teal-200">{`"${s}"`}</span>
            {i < stack.length - 1 ? ", " : ""}
          </span>
        ))}
        ],
      </p>
      <p className="pl-4">
        <span className="text-zinc-400">based:</span> <span className="text-teal-200">{`"${LOCATION}"`}</span>,
      </p>
      <p>{"};"}</p>
    </div>
  );
}

export function Hero({ profile, isLoading }: { profile: Profile; isLoading: boolean }) {
  const intro = profile.description?.trim() || DEFAULT_INTRO;
  const title = (profile.title || "Full Stack").toLowerCase();
  const subtitle = (profile.subtitle || "Developer").toLowerCase();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
      <div aria-hidden className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-18%] h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-teal-400/[0.13] blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[30%] h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        {isLoading ? (
          <div className="space-y-6" aria-hidden>
            <div className="h-8 w-56 animate-pulse rounded-full bg-white/5" />
            <div className="h-28 w-full max-w-xl animate-pulse rounded-2xl bg-white/5" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-white/5" />
            <div className="h-12 w-72 animate-pulse rounded-full bg-white/5" />
          </div>
        ) : (
          <div>
            <Reveal instant>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2 pr-3.5 text-sm text-zinc-300">
                <span className="grid size-6 place-items-center rounded-full bg-teal-300/15 text-teal-300">
                  <MapPin className="size-3.5" aria-hidden />
                </span>
                <span>
                  {profile.greeting || "I'm"} <span className="font-semibold text-white">{profile.name || "Sanni Opeyemi"}</span>
                  <span className="text-zinc-500"> · {LOCATION}</span>
                </span>
              </span>
            </Reveal>

            <Reveal instant delay={0.08}>
              <h1 className="mt-7 text-[3.4rem] font-semibold leading-[0.92] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.2rem]">
                <span className="capitalize">{title}</span>
                <br />
                <span className="text-gradient font-display font-normal italic capitalize tracking-[-0.02em]">{subtitle}</span>
              </h1>
            </Reveal>

            <Reveal instant delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-zinc-400 md:text-xl">{intro}</p>
            </Reveal>

            <Reveal instant delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className={`group inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-black shadow-[0_0_40px_-8px_rgb(94_234_212/0.7)] transition-all hover:bg-teal-200 ${focusRing}`}
                  >
                    Get in touch
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                )}
                <a
                  href="#work"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5 ${focusRing}`}
                >
                  See my work
                </a>
                <div className="sm:ml-2">
                  <SocialLinks profile={profile} />
                </div>
              </div>
            </Reveal>
          </div>
        )}

        <Reveal instant delay={0.2} className="relative mx-auto w-full max-w-[400px] lg:mx-0 lg:justify-self-end">
          <div className="relative">
            <div aria-hidden className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-teal-300/60 via-white/10 to-cyan-500/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#0d0f13]">
              {isLoading ? (
                <div className="size-full animate-pulse bg-white/5" />
              ) : profile.portraitImage ? (
                <Image
                  src={profile.portraitImage}
                  alt={profile.name ? `${profile.name}` : "Portrait"}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                />
              ) : (
                <div className="bg-grid grid size-full place-items-center">
                  <span className="font-display text-8xl italic text-white/80">{initialsOf(profile.name)}</span>
                </div>
              )}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07080a]/70 via-transparent to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-10 -left-6 hidden sm:block lg:-left-24"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <CodeCard profile={profile} />
            </motion.div>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-24 max-w-6xl px-6">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/10 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={0.05 * i}
              className={`p-6 md:p-7 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  {stat.value}
                  <span className="text-teal-300">{stat.unit}</span>
                </p>
                <p className="mt-2 text-sm leading-snug text-zinc-400">{stat.label}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Marquee */

export function Marquee({ profile }: { profile: Profile }) {
  const items = Array.from(new Set([...splitList(profile.skills), ...splitList(profile.tools), "TanStack Query", "Framer Motion", "Playwright", "WCAG"]));
  if (items.length === 0) return null;
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-white/[0.07] bg-white/[0.015] py-5" aria-label="Skills">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-10">
          {row.map((item, i) => (
            <li key={`${item}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-10 whitespace-nowrap text-lg font-medium text-zinc-500">
              {item}
              <span className="text-teal-300/60">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Work */

function shotOf(project: Project): string {
  const host = hostOf(project.url);
  const repo = project.source === "github" && project.repo ? project.repo.toLowerCase() : "";
  return SHOTS[host] || (repo && REPO_SHOTS[repo]) || project.image || "";
}

function Placeholder({ title, backend, small = false }: { title: string; backend?: boolean; small?: boolean }) {
  const Icon = backend ? Server : AppWindow;
  return (
    <div className="bg-grid grid size-full place-items-center bg-gradient-to-br from-teal-500/10 to-cyan-500/5" role="img" aria-label={`${title} (no screenshot yet)`}>
      <div className="flex flex-col items-center gap-3 px-4 text-center">
        <span className={`grid place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-teal-200/80 ${small ? "size-12" : "size-16"}`}>
          <Icon className={small ? "size-6" : "size-8"} aria-hidden />
        </span>
        {!small && <span className="font-display text-2xl italic text-white/60">{title}</span>}
      </div>
    </div>
  );
}

function StatusBadges({ project }: { project: Project }) {
  if (!project.inDevelopment && !project.backendOnly) return null;
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {project.inDevelopment && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200">
          <span className="size-1.5 rounded-full bg-amber-300" aria-hidden />
          In development
        </span>
      )}
      {project.backendOnly && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/30 bg-violet-300/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-200">
          <Server className="size-3" aria-hidden />
          Backend / API
        </span>
      )}
    </span>
  );
}

function BrowserFrame({ src, host, title, backend }: { src?: string; host: string; title: string; backend?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f13] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex max-w-[60%] items-center gap-2 truncate rounded-md bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-400">
          <span className="size-1.5 shrink-0 rounded-full bg-teal-300" aria-hidden />
          <span className="truncate">{host || "localhost"}</span>
        </div>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={`Screenshot of ${title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <Placeholder title={title} backend={backend} />
        )}
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const secondary: LinkItem[] = [];
  if (project.githubUrl) secondary.push({ href: project.githubUrl, label: "Code", icon: FaGithub });
  if (project.demoUrl) secondary.push({ href: project.demoUrl, label: "Demo", icon: CirclePlay });
  if (project.designUrl) secondary.push({ href: project.designUrl, label: "Design", icon: PenTool });
  if (project.articleUrl) secondary.push({ href: project.articleUrl, label: "Case study", icon: BookOpen });

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-teal-200 ${focusRing}`}
        >
          {project.backendOnly ? "Open the API" : "Visit live site"}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      )}
      {secondary.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5 ${focusRing}`}
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isAdmin,
  onEdit,
  onDelete,
}: {
  project: Project;
  index: number;
  isAdmin: boolean;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}) {
  const host = hostOf(project.url);
  const title = project.title || "Untitled project";
  const shot = shotOf(project);
  const description = project.description?.trim() || SUMMARIES[host] || "";
  const highlights = HIGHLIGHTS[host] || project.highlights || [];
  const fromGithub = project.source === "github";
  const tags = splitList(project.tags);
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="group relative grid items-center gap-8 rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.035] to-white/[0.01] p-5 transition-colors hover:border-white/15 md:p-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          {project.url ? (
            <a href={project.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden>
              <BrowserFrame src={shot} host={host} title={title} backend={project.backendOnly} />
            </a>
          ) : (
            <BrowserFrame src={shot} host={host} title={title} backend={project.backendOnly} />
          )}
        </div>

        <div className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}>
          <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
            <span className="text-teal-300">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-6 bg-white/15" aria-hidden />
            {project.date && <span className="uppercase tracking-wider">{project.date}</span>}
          </div>

          {(project.inDevelopment || project.backendOnly) && (
            <div className="mt-4">
              <StatusBadges project={project} />
            </div>
          )}

          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h3>

          {project.role && (
            <p className="mt-3 inline-flex rounded-full border border-teal-300/25 bg-teal-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200">
              {project.role}
            </p>
          )}

          {description && <p className="mt-5 text-base leading-relaxed text-zinc-400">{description}</p>}

          {highlights.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {highlights.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                  <Check className="mt-0.5 size-4 shrink-0 text-teal-300" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          )}

          {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
              {tags.map((tag) => (
                <li key={tag} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
        </div>

        {isAdmin && fromGithub && (
          <p className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
            From GitHub · switch it off in the admin panel
          </p>
        )}

        {isAdmin && !fromGithub && (
          <div className="absolute right-4 top-4 z-20 flex gap-2">
            <button
              type="button"
              onClick={() => onEdit(project)}
              aria-label={`Edit ${title}`}
              className={`grid size-9 place-items-center rounded-full bg-white text-black shadow-lg transition hover:bg-teal-200 ${focusRing}`}
            >
              <Pencil className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onDelete(project.id)}
              aria-label={`Delete ${title}`}
              className={`grid size-9 place-items-center rounded-full bg-red-500 text-white shadow-lg transition hover:bg-red-600 ${focusRing}`}
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </div>
        )}
      </article>
    </Reveal>
  );
}

export function Work({
  profile,
  projects,
  isLoading,
  isAdmin,
  onEdit,
  onDelete,
}: {
  profile: Profile;
  projects: Project[];
  isLoading: boolean;
  isAdmin: boolean;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}) {
  const heading = profile.portfolioHeading || "Selected Work";
  const titleA = (profile.portfolioTitle || "Recent").toLowerCase();
  const titleB = (profile.portfolioSubtitle || "Projects").toLowerCase();
  const all = projects.filter((p): p is Project => p != null);
  const list = all.filter((p) => p.source !== "github" || p.featured);
  const more = all.filter((p) => p.source === "github" && !p.featured);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionLabel index="01">{heading}</SectionLabel>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
              <span className="capitalize">{titleA}</span>{" "}
              <span className="font-display font-normal italic text-zinc-400">{titleB}</span>
            </h2>
          </Reveal>
          {!isLoading && all.length > 0 && (
            <Reveal delay={0.1}>
              <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
                {all.length === 1 ? "1 project" : `${all.length} projects`}, from AI SaaS platforms to full-stack builds.
              </p>
            </Reveal>
          )}
        </div>

        <div className="mt-14 space-y-8">
          {isLoading ? (
            [0, 1].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-[2rem] border border-white/[0.06] bg-white/[0.03]" />)
          ) : all.length === 0 ? (
            <div className="grid place-items-center rounded-[2rem] border border-dashed border-white/10 py-24 text-sm text-zinc-500">No projects yet.</div>
          ) : (
            list.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} isAdmin={isAdmin} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </div>

        {!isLoading && more.length > 0 && <MoreProjects projects={more} isAdmin={isAdmin} />}
      </div>
    </section>
  );
}

function MoreProjects({ projects, isAdmin }: { projects: Project[]; isAdmin: boolean }) {
  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
          More from <span className="font-display font-normal italic text-zinc-400">GitHub</span>
        </h3>
        <p className="mt-2 text-sm text-zinc-500">Smaller builds, experiments and earlier work, each with a live site.</p>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const tags = splitList(project.tags).slice(0, 4);
          const main = project.url || project.githubUrl;
          const shot = shotOf(project);
          return (
            <li
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors hover:border-white/15 hover:bg-white/[0.04]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06] bg-[#0d0f13]">
                {shot ? (
                  <Image
                    src={shot}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <Placeholder title={project.title || "Project"} backend={project.backendOnly} small />
                )}
                {(project.inDevelopment || project.backendOnly) && (
                  <div className="absolute left-3 top-3 rounded-full bg-black/60 backdrop-blur-sm">
                    <StatusBadges project={project} />
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-medium text-white">
                  {main ? (
                    <a href={main} target="_blank" rel="noreferrer" className={`rounded after:absolute after:inset-0 ${focusRing}`}>
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h4>
                {project.date && <span className="shrink-0 font-mono text-xs text-zinc-600">{project.date}</span>}
              </div>
              {project.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">{project.description}</p>}
              {tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="relative z-10 mt-auto flex gap-4 pt-5 text-xs">
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200">
                    {project.backendOnly ? "API" : "Live"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-zinc-400 hover:text-white">
                    <FaGithub className="h-3.5 w-3.5" aria-hidden /> Code
                  </a>
                )}
              </div>
              {isAdmin && <p className="relative z-10 mt-3 text-[11px] text-amber-300/80">From GitHub · change it in the admin panel</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------- Experience */

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/[0.07] py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel index="02">Experience</SectionLabel>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
            Where {"I've"} <span className="font-display font-normal italic text-zinc-400">worked</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-zinc-400">
            From data analysis to leading frontend for AI products, with accessibility and testing along the way.
          </p>
        </Reveal>

        <div>
          <ol className="relative space-y-6 border-l border-white/10 pl-8">
            {EXPERIENCE.map((job, i) => (
              <li key={job.role} className="relative">
                <span aria-hidden className="absolute -left-[38px] top-7 grid size-3.5 place-items-center rounded-full border border-teal-300/60 bg-[#07080a]">
                  <span className="size-1.5 rounded-full bg-teal-300" />
                </span>
                <Reveal delay={0.05 * i}>
                  <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/15 md:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                        <p className="mt-1 text-sm text-teal-200/90">{job.company}</p>
                      </div>
                      <p className="shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-500">{job.period}</p>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-zinc-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-6 grid gap-4 sm:grid-cols-2 sm:pl-8">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Data & operations</p>
              <ul className="mt-4 space-y-4">
                {OTHER_ROLES.map((r) => (
                  <li key={r.role}>
                    <p className="text-sm font-semibold text-white">{r.role}</p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {r.company} · {r.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-teal-300/[0.08] to-transparent p-6">
              <GraduationCap className="size-6 text-teal-300" aria-hidden />
              <p className="mt-4 text-sm font-semibold text-white">{EDUCATION.degree}</p>
              <p className="mt-1 text-xs text-zinc-400">{EDUCATION.school}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Stack */

const STACK_ICONS: Record<string, IconComponent> = {
  frontend: Braces,
  data: Database,
  ui: Palette,
  backend: Server,
  quality: ShieldCheck,
  tools: Wrench,
};

export function Stack() {
  return (
    <section id="stack" className="relative border-t border-white/[0.07] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="03">Stack</SectionLabel>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-0.035em] text-white md:text-6xl">
            Tools I <span className="font-display font-normal italic text-zinc-400">build with</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((group, i) => {
            const Icon = STACK_ICONS[group.key] || LayoutGrid;
            return (
              <Reveal key={group.key} delay={0.04 * i}>
                <div className="group h-full rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all hover:-translate-y-1 hover:border-teal-300/30 hover:bg-white/[0.035]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-teal-300 transition-colors group-hover:bg-teal-300 group-hover:text-black">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-[13px] text-zinc-300">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Contact */

export function Contact({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="relative px-6 pb-10 pt-12 md:pt-20">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0b0d10] px-6 py-16 text-center md:px-16 md:py-24">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/25 blur-[100px]" />

          <div className="relative">
            <SectionLabelCentered />
            <h2 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
              {"Let's build something"} <span className="text-gradient font-display font-normal italic">together</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-zinc-400 md:text-lg">
              Have a role, a product or an idea in mind? Email is the quickest way to reach me.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className={`group inline-flex max-w-full items-center gap-2.5 rounded-full bg-teal-300 px-6 py-4 text-sm font-semibold text-black shadow-[0_0_50px_-10px_rgb(94_234_212/0.8)] transition-colors hover:bg-teal-200 ${focusRing}`}
                >
                  <Mail className="size-4 shrink-0" aria-hidden />
                  <span className="truncate">{profile.email}</span>
                </a>
              )}
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5 ${focusRing}`}
                >
                  <FileText className="size-4" aria-hidden />
                  View résumé
                </a>
              )}
            </div>
            <div className="mt-8 flex justify-center">
              <SocialLinks profile={profile} size="lg" />
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {year} {profile.name || "Sanni Opeyemi"}. Built with Next.js, Tailwind CSS and Motion.
        </p>
        <div className="flex items-center gap-4">
          <a href="#top" className={`rounded transition-colors hover:text-white ${focusRing}`}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}

function SectionLabelCentered() {
  return (
    <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-300">
      <span className="text-zinc-500">04</span>
      <span className="h-px w-8 bg-teal-300/40" aria-hidden />
      Contact
    </p>
  );
}
