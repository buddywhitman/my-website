export const siteUrl = "https://buddywhitman.vercel.app";
export const personId = siteUrl + "/#person";
export const profiles = {
  github: "https://github.com/buddywhitman",
  linkedin: "https://www.linkedin.com/in/buddywhitman",
  orcid: "https://orcid.org/0000-0003-4078-1780",
};

export const archives = {
  software: { title: "Software", description: "Tools for finding jobs from employer listings and using those results from an MCP client." },
  hardware: { title: "Hardware", description: "Sensor validation on ESP32, open hardware, and embedded documentation." },
  research: { title: "Research", description: "Two peer-reviewed studies on multimodal biofeedback: first the measurement system, then a pilot intervention." },
  "open-source": { title: "Open Source", description: "Published packages, plugin code, and merged upstream changes." },
  talks: { title: "Talks", description: "Slides and talks from public events." },
} as const;

export type Area = keyof typeof archives;
type Work = {
  id: string;
  date: string;
  title: string;
  context: string;
  summary: string;
  areas: Area[];
  sources: { label: string; url: string }[];
  publication?: { journal: string; doi: string };
};

export function newestFirst<T extends { date: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  }).format(new Date(date));
}

export const publicWork = newestFirst<Work>([
  {
    id: "biofeedback-pilot",
    date: "2026-11-24",
    title: "Effects of Closed-Loop Emotion-Adaptive Multimodal Biofeedback on Resting Autonomic Regulation and Stress in Young Adults: An Exploratory Pilot Randomized Controlled Intervention Study",
    context: "Co-author / Applied Psychophysiology and Biofeedback",
    summary: "A pilot randomized study of an emotion-adaptive biofeedback intervention. The paper examines resting autonomic regulation and stress in young adults.",
    areas: ["research"],
    sources: [{ label: "Publisher / DOI", url: "https://doi.org/10.1007/s10484-026-09816-3" }],
    publication: { journal: "Applied Psychophysiology and Biofeedback", doi: "10.1007/s10484-026-09816-3" },
  },
  {
    id: "employed-plugins",
    date: "2026-10-11",
    title: "Employed plugins",
    context: "Public repository",
    summary: "Plugin source for connecting Employed job search to assistant workflows.",
    areas: ["software", "open-source"],
    sources: [{ label: "GitHub repository", url: "https://github.com/Guaq-AI/employed-plugins" }],
  },
  {
    id: "employed-mcp",
    date: "2026-09-29",
    title: "Employed MCP",
    context: "First npm release",
    summary: "A package for searching and filtering job listings through the Model Context Protocol.",
    areas: ["software", "open-source"],
    sources: [
      { label: "npm package", url: "https://www.npmjs.com/package/employed-mcp" },
      { label: "Employed documentation", url: "https://jobs.guaqai.me/docs" },
    ],
  },
  {
    id: "biofeedback-validation",
    date: "2026-04-01",
    title: "Technical validation of a multimodal emotion-adaptive biofeedback system for autonomic regulation using guided breathing",
    context: "Co-author / Scientific Reports",
    summary: "We checked ECG, skin conductance, and respiration measurements from an ESP32-based system against references, then ran one guided-breathing session to test feasibility.",
    areas: ["research", "hardware"],
    sources: [{ label: "Publisher / DOI", url: "https://doi.org/10.1038/s41598-026-46105-9" }],
    publication: { journal: "Scientific Reports", doi: "10.1038/s41598-026-46105-9" },
  },
  {
    id: "open-source-hardware",
    date: "2024-04-13",
    title: "Open Source Hardware",
    context: "Manipal Open Source Week",
    summary: "Slides on what makes hardware open source and what needs to be published alongside a design.",
    areas: ["talks", "hardware"],
    sources: [{ label: "Slides (PDF)", url: "/docs/Open-Source-Hardware.pdf" }],
  },
  {
    id: "liquidcrystal",
    date: "2023-05-11",
    title: "Arduino LiquidCrystal: document 5×10 characters",
    context: "Merged pull request",
    summary: "Clarified that 5×10 character mode is display-dependent and uses the first row.",
    areas: ["open-source", "hardware"],
    sources: [{ label: "Arduino / pull request #70", url: "https://github.com/arduino-libraries/LiquidCrystal/pull/70" }],
  },
]);
