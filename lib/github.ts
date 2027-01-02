import type { Project } from "@/app/components/portfolio/types";
import { HIDDEN_REPOS, SHOW_ALL_REPOS } from "@/lib/portfolio-settings";

// Projects shown on the portfolio straight from GitHub.
// Which repos show is set in lib/portfolio-settings.ts (SHOW_ALL_REPOS and HIDDEN_REPOS).
// In a repo, a `portfolio.json` with "show": true or false always wins, and "show": true
// also makes it a full-size featured card. Full guide: docs/ADD-A-PROJECT.md

const GITHUB_USER = process.env.GITHUB_USER || "sanni1244";
export const GITHUB_REVALIDATE_SECONDS = 3600;

interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  private: boolean;
  default_branch: string;
  topics?: string[];
  language: string | null;
  created_at: string;
  pushed_at: string;
}

interface PortfolioMeta {
  show?: boolean;
  title?: string;
  description?: string;
  role?: string;
  date?: string;
  liveUrl?: string;
  demoUrl?: string;
  designUrl?: string;
  articleUrl?: string;
  image?: string;
  tags?: string[] | string;
  highlights?: string[];
  order?: number;
  showCode?: boolean;
  featured?: boolean;
}

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

function prettify(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function rawUrl(repo: GithubRepo, path: string): string {
  const clean = path.replace(/^\.?\//, "");
  return `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${clean}`;
}

function resolveImage(repo: GithubRepo, image?: string): string {
  if (image && /^https?:\/\//i.test(image)) return image;
  if (image) return rawUrl(repo, image);
  return `https://opengraph.githubassets.com/1/${repo.full_name}`;
}

async function readMeta(repo: GithubRepo): Promise<PortfolioMeta | null> {
  try {
    const res = await fetch(rawUrl(repo, "portfolio.json"), {
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    return data && typeof data === "object" ? (data as PortfolioMeta) : null;
  } catch {
    return null;
  }
}

function toProject(repo: GithubRepo, meta: PortfolioMeta | null): Project & { order: number } {
  const topicTags = (repo.topics || []).filter((t) => t !== "portfolio");
  const rawTags = meta?.tags;
  const rawHighlights = meta?.highlights;
  const tags = Array.isArray(rawTags)
    ? rawTags.join(", ")
    : typeof rawTags === "string"
      ? rawTags
      : [repo.language, ...topicTags].filter(Boolean).join(", ");

  return {
    id: `gh-${repo.id}`,
    source: "github",
    title: meta?.title || prettify(repo.name),
    description: meta?.description || repo.description || "",
    url: meta?.liveUrl || repo.homepage || "",
    githubUrl: meta?.showCode === false ? "" : repo.html_url,
    demoUrl: meta?.demoUrl || "",
    designUrl: meta?.designUrl || "",
    articleUrl: meta?.articleUrl || "",
    image: resolveImage(repo, meta?.image),
    role: meta?.role || "",
    date: meta?.date || String(new Date(repo.created_at).getFullYear()),
    tags,
    highlights: Array.isArray(rawHighlights) ? rawHighlights.filter((h) => typeof h === "string") : [],
    featured: typeof meta?.featured === "boolean" ? meta.featured : meta?.show === true,
    order: typeof meta?.order === "number" ? meta.order : 1000,
  };
}

export async function getGithubProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`, {
      headers: headers(),
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const repos: GithubRepo[] = await res.json();
    if (!Array.isArray(repos)) return [];

    const hidden = new Set(HIDDEN_REPOS.map((n) => n.toLowerCase()));
    const candidates = repos.filter((r) => !r.fork && !r.archived && !r.private);
    const metas = await Promise.all(candidates.map((repo) => readMeta(repo)));

    const projects = candidates
      .map((repo, i) => ({ repo, meta: metas[i] }))
      .filter(({ repo, meta }) => {
        if (meta && typeof meta.show === "boolean") return meta.show;
        if (hidden.has(repo.name.toLowerCase())) return false;
        return SHOW_ALL_REPOS || (repo.topics || []).includes("portfolio");
      })
      .map(({ repo, meta }) => ({ project: toProject(repo, meta), pushed: Date.parse(repo.pushed_at) }));

    projects.sort((a, b) => a.project.order - b.project.order || b.pushed - a.pushed);

    return projects.map(({ project }) => project);
  } catch {
    return [];
  }
}
