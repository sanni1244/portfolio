# How to add a project to Sanni Opeyemi's portfolio

This is for any person or AI assistant creating or updating a repository on the
GitHub account **sanni1244**. The portfolio at https://sanniapp.vercel.app reads the
account's public repositories and lists them automatically. Nothing else needs to be
changed in the portfolio's code.

## The rule

Only **public** repos that are **not forks and not archived** can appear. Then:

1. **`lib/portfolio-settings.ts`** in the portfolio repo holds the main switch.
   - `SHOW_ALL_REPOS = true` (the current setting): every such repo shows, except the
     names listed in `HIDDEN_REPOS`.
   - `SHOW_ALL_REPOS = false`: only repos that opt in (below) show.
   - To hide a repo, add its name to `HIDDEN_REPOS`.
2. A **`portfolio.json`** file in the root of a repo's default branch always wins:
   - `"show": true` shows it (even if it is in `HIDDEN_REPOS`) and makes it a large
     featured card with a screenshot, next to the hand-picked projects.
   - `"show": false` hides it.
3. Repos shown without a `portfolio.json` appear as small cards in the
   "More from GitHub" grid, using the repo's description, Website field and topics.

Shortcut: when `SHOW_ALL_REPOS` is false, the GitHub topic `portfolio` also shows a repo.

The portfolio refreshes its list from GitHub about once an hour, so a new project can
take up to an hour to appear.

## portfolio.json

Only `show` is required. Every other field is optional and falls back to the repo's
GitHub data.

| Field         | Type                | What it does                                                        | Fallback                         |
|---------------|---------------------|---------------------------------------------------------------------|----------------------------------|
| `show`        | boolean             | `true` shows it as a featured card, `false` hides it                | the settings file decides        |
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
3. Add a screenshot, ideally 1600 × 1000 pixels (16:10), as `docs/screenshot.png`.
   Use a real screenshot of the running app, not a mock-up.
4. To feature it, add `portfolio.json` to the repo root with `"show": true` and at least
   `title`, `description`, `tags` and `image`. Without the file it still shows as a small card.
5. Keep `description` and `highlights` factual: only what the project really does.
6. Commit to the default branch.

## Notes

- Projects added by hand in the portfolio's admin panel are kept and shown first.
  A GitHub project with the same live URL or repo URL as one of them is not shown twice.
- Private repositories are never shown, even with `"show": true`.
- The JSON must be valid. If it can't be parsed, the settings file decides.
