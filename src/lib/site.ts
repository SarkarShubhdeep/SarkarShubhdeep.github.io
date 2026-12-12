export const site = {
  name: "Shubhdeep Sarkar",
  email: "sarkarshubhdeep2@gmail.com",
  github: "https://github.com/SarkarShubhdeep",
  linkedin: "https://www.linkedin.com/in/shubhdeep-sarkar",
  resume: "/Shubhdeep_Sarkar_Resume.pdf",
  timezone: "America/Indiana/Indianapolis",
  city: "Fort Wayne",
};

export type Project = {
  id: "tessera" | "schema";
  index: string;
  name: string;
  tagline: string;
  description: string;
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  primaryHref: string;
  image: string;
  altImage?: string;
  alt: string;
};

export const projects: Project[] = [
  {
    id: "tessera",
    index: "01",
    name: "Tessera",
    tagline: "The agent designs the screen. The device draws it.",
    description:
      "An open-source interface for square-screen ESP32 AI devices. Instead of squeezing a chatbot onto a tiny display, Claude picks a plate (a timer, a list, a gauge) through a tool call, and the device renders it natively at 60 fps.",
    meta: [
      { label: "Year", value: "2026" },
      { label: "Role", value: "Design + engineering" },
      { label: "Stack", value: "C, LVGL, Claude API, MCP" },
      { label: "Status", value: "Early design" },
    ],
    links: [
      { label: "Live site", href: "https://sarkarshubhdeep.github.io/tessera/" },
      { label: "GitHub", href: "https://github.com/SarkarShubhdeep/tessera" },
    ],
    primaryHref: "https://sarkarshubhdeep.github.io/tessera/",
    image: "/work/tessera-hero-dark.jpg",
    alt: "Tessera landing page with a live ESP32 device preview showing a tea timer",
  },
  {
    id: "schema",
    index: "02",
    name: "Schema",
    tagline: "The task manager that replaced my Notion.",
    description:
      "A keyboard-first macOS app for to-dos, pages, habits and focus timers. Every shortcut exists because I wanted it. It's on TestFlight and I use it daily, which is the harshest QA process I know.",
    meta: [
      { label: "Year", value: "2026" },
      { label: "Role", value: "Solo, design + build" },
      { label: "Stack", value: "SwiftUI, SwiftData" },
      { label: "Status", value: "v0.5 on TestFlight" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/SarkarShubhdeep/schema" }],
    primaryHref: "https://github.com/SarkarShubhdeep/schema",
    image: "/work/schema-1440-daily-todos-dark.jpg",
    altImage: "/work/schema-habits-dark.jpg",
    alt: "Schema for macOS showing a Daily Todos list with reminders and a weekly overview",
  },
];

export const toolbox = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Design systems"] },
  { group: "Backend", items: ["Node.js", "MongoDB", "MySQL", "Django", "WebSockets"] },
  { group: "Apps", items: ["SwiftUI", "Flutter", "Capacitor"] },
  { group: "AI", items: ["Claude API", "MCP servers", "Agent workflows"] },
];
