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
  id: "tessera" | "schema" | "habitat";
  index: string;
  name: string;
  tagline: string;
  description: string;
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  primaryHref: string;
  image: string;
  altImage?: string;
  /** object-position for the header image on wide cards, where the left side sits under the text fade. */
  focus?: string;
  /** "window": an app window sitting in the right half, running slightly off the edge.
   *  "device": a cut-out device shot centred in the card's right half instead of a full-bleed screenshot. */
  layout?: "cover" | "device" | "window";
  /** Intrinsic pixel size of `image`, used to keep its aspect ratio. */
  imageSize?: [number, number];
  alt: string;
};

export const projects: Project[] = [
  {
    id: "tessera",
    index: "01",
    name: "Tessera",
    tagline: "The agent designs the screen. The device draws it.",
    description:
      "An open-source interface for small AI devices: Claude answers with screens, not paragraphs. Hold the button and speak, and instead of a wall of text Claude picks a plate (a timer, a list, a gauge) through one tool call. The device draws it natively.",
    meta: [
      { label: "Year", value: "2026" },
      { label: "Role", value: "Design + engineering" },
      { label: "Stack", value: "C, LVGL, Claude API, Groq" },
      { label: "Status", value: "Early design" },
    ],
    links: [
      { label: "Live site", href: "https://sarkarshubhdeep.github.io/tessera/" },
      { label: "GitHub", href: "https://github.com/SarkarShubhdeep/tessera" },
    ],
    primaryHref: "https://sarkarshubhdeep.github.io/tessera/",
    image: "/work/tessera-hero-dark.jpg",
    layout: "window",
    imageSize: [2000, 1250],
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
    links: [
      { label: "Live site", href: "https://sarkarshubhdeep.github.io/schema/" },
      { label: "GitHub", href: "https://github.com/SarkarShubhdeep/schema" },
    ],
    primaryHref: "https://sarkarshubhdeep.github.io/schema/",
    image: "/work/schema-1440-daily-todos-dark.jpg",
    layout: "window",
    imageSize: [2000, 1111],
    altImage: "/work/schema-habits-dark.jpg",
    alt: "Schema for macOS showing a Daily Todos list with reminders and a weekly overview",
  },
  {
    id: "habitat",
    index: "03",
    name: "Habitat",
    tagline: "Because \u201cI just call for everything\u201d isn\u2019t a feature.",
    description:
      "A resident app for apartment living: rent, maintenance requests and community notices in one place instead of three. I started with surveys and interviews in my own housing community, and the answer I kept hearing was that people just call the office. So the design had one job: make calling unnecessary.",
    meta: [
      { label: "Type", value: "Independent study" },
      { label: "Role", value: "Research + UI design" },
      { label: "Tools", value: "Figma" },
      { label: "Status", value: "Design case study" },
    ],
    links: [{ label: "Case study", href: "/habitat/" }],
    primaryHref: "/habitat/",
    image: "/work/habitat-phone.webp",
    layout: "device",
    alt: "Habitat resident app home screen with service requests, helpline and payment center",
  },
];

export const toolbox = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Design systems"] },
  { group: "Backend", items: ["Node.js", "MongoDB", "MySQL", "Django", "WebSockets"] },
  { group: "Apps", items: ["SwiftUI", "Flutter", "Capacitor"] },
  {
    group: "AI",
    items: [
      "Multi-agent workflows",
      "Custom MCP servers",
      "Claude API + tool use",
      "Context engineering",
      "AI-assisted research",
      "Reviewing every diff",
    ],
  },
];
