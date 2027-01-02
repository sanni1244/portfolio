// Static content taken from Ope's CV. Projects and profile still come from the database.

export const DEFAULT_INTRO =
  "Full stack developer building AI-powered recruitment and equity-research products with React, Next.js, TypeScript and Node.js.";

// GitHub repos hidden until they are switched on in the admin panel (before anything is saved there).
// Repos with no live site never show. The sites below were down, empty or broken when checked on Jan 2, 2027,
// or are duplicates and old portfolios; switch one back on in the admin panel once it works.
export const DEFAULT_HIDDEN_REPOS = [
  "sanni1244",
  "portfolio",
  "portfolio_web",
  "portfolio_da",
  "freddie",
  "Smoothie-order",
  "Department-course-original",
  "siwes-project",
  "lazarus",
  "mySmoothie",
  "InsightGen-Analytics",
  "guessthecountry",
  "planet",
  "blog",
  "hospital",
];

// Repos tagged "In development" until changed in the admin panel.
export const DEFAULT_DEV_REPOS = [
  "lagos-events",
  "wwe-world",
  "weirdnet",
  "space-app",
  "football-predictor",
  "credit-project",
  "images",
];

// Repos that are a backend or API only, not a web app, until changed in the admin panel.
export const DEFAULT_BACKEND_REPOS = ["mySmoothie", "e-backend"];

// Better names for GitHub projects whose repo name doesn't say what they are, by repo name in lower case.
export const REPO_TITLES: Record<string, string> = {
  "credit-project": "Billion Dollar Man",
  images: "Nexus AI",
};

// Screenshots of each GitHub project's live site (taken Jan 2, 2027), by repo name in lower case.
export const REPO_SHOTS: Record<string, string> = Object.fromEntries(
  [
    "all-about-science",
    "calculator",
    "cars-selection",
    "contact-in",
    "credit-project",
    "departmental-course-lasu-",
    "dictionary",
    "e-commerce_web",
    "elearning",
    "football-predictor",
    "house-repair-web-design",
    "images",
    "lagos-events",
    "payment-page",
    "siwes-project-frontend",
    "smart-se",
    "space",
    "space-app",
    "stopwatch",
    "team-display",
    "tic-tac-toe",
    "weirdnet",
    "wwe-world",
  ].map((repo) => [repo, `/projects/gh-${repo}.webp`]),
);

export const DEFAULT_LINKEDIN = "https://www.linkedin.com/in/opelin";

export const LOCATION = "Lagos, Nigeria";

// Fresh screenshots of each live site, matched by hostname.
export const SHOTS: Record<string, string> = {
  "freddie.aiwork.app": "/projects/freddie.webp",
  "orion.ai-wk.com": "/projects/orion.webp",
  "orion.aiwork.app": "/projects/orion.webp",
  "rizzstore.vercel.app": "/projects/rizzstore.webp",
};

export const SUMMARIES: Record<string, string> = {
  "orion.ai-wk.com": "AI equity research and stock analysis platform.",
  "orion.aiwork.app": "AI equity research and stock analysis platform.",
  "rizzstore.vercel.app": "Full-stack e-commerce store.",
};

export const HIGHLIGHTS: Record<string, string[]> = {
  "freddie.aiwork.app": [
    "7-stage hiring workflow, from job posting and AI resume screening to contracts and onboarding",
    "Cut manual recruiter effort by over 60%",
    "Workforce modules for staff records, teams, compliance, reviews and compensation",
  ],
  "orion.ai-wk.com": [
    "TradingView and Recharts stock charts with comparison views",
    "Stock screener covering ~6,000 global stocks",
  ],
  "orion.aiwork.app": [
    "TradingView and Recharts stock charts with comparison views",
    "Stock screener covering ~6,000 global stocks",
  ],
  "rizzstore.vercel.app": [
    "React frontend with a Node.js and Express REST API",
    "Product data stored in MongoDB",
  ],
};

export const STATS = [
  { value: "5", unit: "yrs", label: "Building for the web" },
  { value: "2", unit: "", label: "Production AI SaaS platforms led" },
  { value: "60", unit: "%+", label: "Less manual recruiter work on Freddie" },
  { value: "6k", unit: "", label: "Global stocks in the Orion screener" },
];

export const EXPERIENCE = [
  {
    role: "Frontend Engineer",
    company: "Alpharithminv Investments (Aiwork)",
    period: "2025 — Present",
    points: [
      "Lead frontend architecture and delivery for Freddie HR and Orion Insights.",
      "Built multi-tenant routing and authentication for 3 user types with React Context, Next.js middleware and cookie sessions.",
      "Turned Figma designs into a reusable component library with 2 themes, working in Agile sprints with design, backend and product.",
    ],
  },
  {
    role: "Accessibility Engineer & QA (Contract)",
    company: "Offpista, for AudioEye",
    period: "Jun 2026 — Aug 2026",
    points: [
      "Audited websites against WCAG with WAVE, NVDA, JAWS and VoiceOver.",
      "Resolved 95% of flagged issues with JavaScript and jQuery remediations.",
    ],
  },
  {
    role: "Full Stack Developer (Freelance)",
    company: "Self-employed",
    period: "2021 — Present",
    points: [
      "Scoped and shipped React and Node.js apps for clients in 4 industries.",
      "Revamped HNG Code Camp sites in React for better navigation and accessibility, ranking in the top 8%.",
    ],
  },
];

export const OTHER_ROLES = [
  { role: "Tracking Analyst & Client Manager Assistant", company: "Nova Track Limited", period: "2024 — Present" },
  { role: "Data & Operations Analyst", company: "Infonomics Nigeria", period: "2022 — 2024" },
];

export const EDUCATION = {
  degree: "B.Sc. Computer Science (Second Class Upper)",
  school: "Lagos State University (LASU)",
};

export const STACK = [
  { key: "frontend", title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"] },
  { key: "data", title: "State & data", items: ["Redux Toolkit", "TanStack Query", "React Hook Form", "Yup", "REST APIs", "Axios"] },
  { key: "ui", title: "UI & charts", items: ["Radix UI", "Framer Motion", "dnd-kit", "TradingView", "Recharts", "next-intl", "Figma"] },
  { key: "backend", title: "Backend", items: ["Node.js", "Express", "MongoDB", "MySQL", "Postman"] },
  { key: "quality", title: "Testing & accessibility", items: ["Playwright", "WCAG audits", "ARIA", "NVDA", "JAWS", "VoiceOver", "WAVE"] },
  { key: "tools", title: "Tools", items: ["Git", "GitHub Actions", "Vercel", "ESLint", "Jira", "Agile / Scrum"] },
] as const;

export function hostOf(url?: string): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function splitList(value?: string): string[] {
  return (value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
