# How to add a project to Sanni Opeyemi's portfolio

This is for any person or AI assistant creating or updating a repository on the
GitHub account **sanni1244**. The portfolio at https://sanniapp.vercel.app reads the
account's public repositories and shows only the ones that opt in. Nothing else needs
to be changed in the portfolio's code.

## The rule

A repository appears in the portfolio when **both** are true:

1. It is **public**, not a fork and not archived.
2. It has a file named **`portfolio.json`** in the root of its default branch with
   `"show": true`.

Setting `"show": false` (or leaving the file out) keeps the project off the portfolio.
That is the switch for projects that should not appear.

Shortcut: adding the GitHub topic `portfolio` to a repo also shows it, using only the
repo's own description, homepage and topics. A `portfolio.json` with `"show": false`
still wins over the topic.

The portfolio refreshes its list from GitHub about once an hour, so a new project can
take up to an hour to appear.

## portfolio.json

Only `show` is required. Every other field is optional and falls back to the repo's
GitHub data.

| Field         | Type                | What it does                                                        | Fallback                         |
|---------------|---------------------|---------------------------------------------------------------------|----------------------------------|
| `show`        | boolean             | `true` shows the project, `false` hides it                          | hidden (unless topic `portfolio`)|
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
4. Add `portfolio.json` to the repo root with `"show": true` and at least `title`,
   `description`, `tags` and `image`.
5. Keep `description` and `highlights` factual: only what the project really does.
6. Commit to the default branch.

## Notes

- Projects added by hand in the portfolio's admin panel are kept and shown first.
  A GitHub project with the same live URL or repo URL as one of them is not shown twice.
- Private repositories are never shown, even with `"show": true`.
- The JSON must be valid. If it can't be parsed, the topic rule decides.
