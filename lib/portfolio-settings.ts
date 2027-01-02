// Which GitHub repos appear on the portfolio. See docs/ADD-A-PROJECT.md.

// true: every public repo that isn't a fork or archived shows, except those in HIDDEN_REPOS.
// false: only repos with portfolio.json "show": true (or the topic `portfolio`) show.
export const SHOW_ALL_REPOS = true;

// Repo names to keep off the portfolio. A repo's own portfolio.json "show": true overrides this.
export const HIDDEN_REPOS: string[] = [
  "sanni1244", // GitHub profile README, not a project
  "portfolio_web", // old portfolio, now redirects here
];
