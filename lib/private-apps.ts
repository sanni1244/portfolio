// Live apps whose GitHub repos are private, so GitHub's public list can't see them.
// They show in "More from GitHub" without a Code button and use the same admin on/off switch.
// When GITHUB_TOKEN is set in Vercel, private repos with a Website field are found automatically
// and this list is only a fallback. See docs/ADD-A-PROJECT.md.

export interface PrivateApp {
  repo: string;
  title: string;
  description: string;
  liveUrl: string;
  tags: string;
  year: string;
}

export const PRIVATE_APPS: PrivateApp[] = [
  {
    repo: "lagos-events",
    title: "Lagos Events",
    description: "Events, parties and fun places across Lagos and Nigeria.",
    liveUrl: "https://lagos-events-beryl.vercel.app",
    tags: "TypeScript",
    year: "2027",
  },
  {
    repo: "wwe-world",
    title: "WWE World",
    description: "Wrestler, match, show and title tracker.",
    liveUrl: "https://wwe-world.vercel.app",
    tags: "TypeScript",
    year: "2027",
  },
  {
    repo: "weirdnet",
    title: "WeirdNet",
    description: "A gallery of the internet's weirdest pictures.",
    liveUrl: "https://weirdnet-vert.vercel.app",
    tags: "TypeScript",
    year: "2027",
  },
  {
    repo: "space-app",
    title: "Space App",
    description: "Sky finder, launches, asteroids, planet stats and a rocket game.",
    liveUrl: "https://space-app-nu-vert.vercel.app",
    tags: "TypeScript",
    year: "2026",
  },
  {
    repo: "football-predictor",
    title: "Football Predictor",
    description: "Personal football match predictor.",
    liveUrl: "https://football-predictor-ashy.vercel.app",
    tags: "TypeScript",
    year: "2026",
  },
  {
    repo: "freddie",
    title: "Freddie (test build)",
    description: "Separate deployment of the Freddie HR app.",
    liveUrl: "https://freddie-ten.vercel.app",
    tags: "TypeScript",
    year: "2025",
  },
  {
    repo: "hospital",
    title: "Hospital",
    description: "",
    liveUrl: "https://hospital-sepia-delta.vercel.app",
    tags: "JavaScript",
    year: "2024",
  },
];
