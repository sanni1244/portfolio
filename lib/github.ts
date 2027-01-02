import type { Project } from "@/app/components/portfolio/types";
import { PRIVATE_APPS } from "@/lib/private-apps";

// Projects shown on the portfolio straight from GitHub.
// Every public repo that isn't a fork or archived and has a live site is returned, plus private repos that have a live
// site (from lib/private-apps.ts, or found automatically when GITHUB_TOKEN is set), without a Code link. Which ones show is switched
// on and off in the portfolio's admin panel (GitHub repos tab), saved as hiddenRepos on the profile.
// Optional `portfolio.json` in a repo: "show": false leaves it out, "show": true makes it a
// full-size featured card, and its fields fill in the card. Full guide: docs/ADD-A-PROJECT.md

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

// Only an image named in portfolio.json; the site shows a saved screenshot or a placeholder icon otherwise.
function resolveImage(repo: GithubRepo, image?: string): string {
  if (image && /^https?:\/\//i.test(image)) return image;
  if (image) return rawUrl(repo, image);
  return "";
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
    repo: repo.name,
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

function privateToProject(repo: GithubRepo): Project & { order: number } {
  return {
    id: `gh-${repo.id}`,
    source: "github",
    repo: repo.name,
    title: prettify(repo.name),
    description: repo.description || "",
    url: repo.homepage || "",
    githubUrl: "",
    demoUrl: "",
    designUrl: "",
    articleUrl: "",
    image: "",
    role: "",
    date: String(new Date(repo.created_at).getFullYear()),
    tags: [repo.language, ...(repo.topics || [])].filter(Boolean).join(", "),
    highlights: [],
    featured: false,
    order: 1000,
  };
}

async function listRepos(): Promise<{ repos: GithubRepo[]; withToken: boolean }> {
  const token = Boolean(process.env.GITHUB_TOKEN);
  const url = token
    ? "https://api.github.com/user/repos?per_page=100&affiliation=owner&visibility=all&sort=pushed"
    : `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`;
  const res = await fetch(url, { headers: headers(), next: { revalidate: GITHUB_REVALIDATE_SECONDS } });
  if (!res.ok) return { repos: [], withToken: token };
  const repos: GithubRepo[] = await res.json();
  return { repos: Array.isArray(repos) ? repos : [], withToken: token };
}

export async function getGithubProjects(): Promise<Project[]> {
  try {
    const { repos, withToken } = await listRepos();

    const candidates = repos.filter((r) => !r.fork && !r.archived && !r.private);
    const metas = await Promise.all(candidates.map((repo) => readMeta(repo)));

    const projects = candidates
      .map((repo, i) => ({ repo, meta: metas[i] }))
      .filter(({ meta }) => !(meta && meta.show === false))
      .map(({ repo, meta }) => ({ project: toProject(repo, meta), pushed: Date.parse(repo.pushed_at) }));

    const privateRepos = withToken ? repos.filter((r) => r.private && !r.fork && !r.archived && r.homepage) : [];
    privateRepos.forEach((repo) => projects.push({ project: privateToProject(repo), pushed: Date.parse(repo.pushed_at) }));

    const known = new Set(projects.map(({ project }) => (project.repo || "").toLowerCase()));
    PRIVATE_APPS.filter((app) => !known.has(app.repo.toLowerCase())).forEach((app) => {
      projects.push({
        project: {
          id: `app-${app.repo}`,
          source: "github",
          repo: app.repo,
          title: app.title,
          description: app.description,
          url: app.liveUrl,
          githubUrl: "",
          demoUrl: "",
          designUrl: "",
          articleUrl: "",
          image: "",
          role: "",
          date: app.year,
          tags: app.tags,
          highlights: [],
          featured: false,
          order: 1000,
        },
        pushed: Date.parse(`${app.year}-12-31`),
      });
    });

    projects.sort((a, b) => a.project.order - b.project.order || b.pushed - a.pushed);

    // Only projects with a live deployment.
    return projects.map(({ project }) => project).filter((project) => Boolean(project.url));
  } catch {
    return [];
  }
}
