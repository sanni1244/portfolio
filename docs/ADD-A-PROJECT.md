# How to add a project to Sanni Opeyemi's portfolio

This is for any person or AI assistant creating or updating a repository on the
GitHub account **sanni1244**. The portfolio at https://sanniapp.vercel.app reads the
account's public repositories and lists them automatically.

## The rule

Every repository on **sanni1244** that is **public, not a fork and not archived** and has a
**live deployment** (its **Website** field, or `liveUrl`) appears on the portfolio automatically.
A repo with no live site never shows. Nothing needs to be added to a repo for it to show.

- **Tags:** on the same admin **GitHub** tab, each repo has an **In development** tag (for apps
  still being built) and a **Backend / API only** tag (for projects that are an API or server with
  no real web page). They are saved as `devRepos` and `backendRepos` on the profile. A backend
  project gets a server icon and an "API" link instead of "Live".
- **Images:** each card shows a screenshot of the live site. Screenshots live in the portfolio repo
  at `public/projects/gh-<repo name in lower case>.webp` and are listed in `REPO_SHOTS` in
  `app/components/portfolio/content.ts`. A repo with no screenshot (and no `image` in
  `portfolio.json`) gets a placeholder icon.

- **On/off switch:** Ope turns each repo on or off in the portfolio's admin panel, on the
  **GitHub** tab. The choice is saved in the database (`hiddenRepos` on the profile), not
  in the repo. Do not hide or show repos by editing the portfolio's code.
- **Small card by default:** a repo with no extra setup shows as a small card in the
  "More from GitHub" grid, using its GitHub description, **Website** field and topics.
  So give every new repo a clear description and, if it is deployed, its live URL in the
  Website field.
- **Private repos:** GitHub's public list can't see private repos. Live apps with a
  private repo are listed in `lib/private-apps.ts` in the portfolio repo (title,
  description, live URL) and show without a Code button. When you make a new app in a
  private repo, add an entry there. If a `GITHUB_TOKEN` (read-only, with access to the
  account's repos) is set in Vercel, private repos that have a **Website** field are
  found automatically and the list is only a fallback.
- **Optional `portfolio.json`:** add this file to the repo root to make the project a
  large featured card with a screenshot and highlights (`"show": true`), or to keep it
  off the portfolio entirely (`"show": false`). A repo switched off in the admin panel
  stays hidden even with `"show": true`.

## portfolio.json

The file is optional. Every field is optional and falls back to the repo's
GitHub data.

| Field         | Type                | What it does                                                        | Fallback                         |
|---------------|---------------------|---------------------------------------------------------------------|----------------------------------|
| `show`        | boolean             | `true` makes it a featured card, `false` leaves it out              | small card in the grid           |
| `featured`    | boolean             | `false` keeps a shown project in the small grid                     | same as `show`                   |
| `title`       | string              | Project name on the card                                            | repo name, tidied up             |
| `description` | string              | One or two sentences on what it is                                  | repo description                 |
| `role`        | string              | Ope's role, e.g. "Frontend Developer"                               | none                             |
| `date`        | string              | Year or range, e.g. "2026" or "2025 - Present"                      | year the repo was created        |
| `liveUrl`     | string (URL)        | Link for the "Visit live site" button                               | repo "Website" field             |
| `demoUrl`     | string (URL)        | Interactive demo or video                                           | none                             |
| `designUrl`   | string (URL)        | Figma or design file                                                | none                             |
| `articleUrl`  | string (URL)        | Case study or blog post                                             | none                             |
| `image`       | string              | Screenshot: a path in the repo (e.g. `docs/screenshot.png`) or a full URL | GitHub's social preview card |
| `tags`        | string[] or string  | Tech stack chips                                                    | repo language + topics           |
| `highlights`  | string[]            | 2 or 3 short bullet points shown with ticks                         | none                             |
| `order`       | number              | Lower numbers show first                                            | newest push first                |
| `showCode`    | boolean             | `false` hides the "Code" button                                     | `true`                           |

A full example is in `docs/portfolio.example.json` in the portfolio repo.

## Checklist for a new project

1. Make the repository public.
2. Set the repo's **Website** field to the live URL (or use `liveUrl`).
3. Add a screenshot of the running app (16:10, about 1200 × 750, WebP) to the portfolio repo as
   `public/projects/gh-<repo>.webp` and add the repo to `REPO_SHOTS`, or set `image` in
   `portfolio.json`. Use a real screenshot, not a mock-up.
4. To feature it, add `portfolio.json` to the repo root with `"show": true` and at least
   `title`, `description`, `tags` and `image`. Without the file it still shows as a small card.
5. Keep `description` and `highlights` factual: only what the project really does.
6. Commit to the default branch.

## Notes

- Projects added by hand in the portfolio's admin panel are kept and shown first.
  A GitHub project with the same live URL or repo URL as one of them is not shown twice.
- Private repositories are never shown, even with `"show": true`.
- The JSON must be valid. If it can't be parsed, the repo shows as a small card.
- New repos show straight away when the list refreshes, so Ope may switch off ones that
  aren't ready in the admin panel.
