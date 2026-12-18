import { personId, profiles, publicWork, siteUrl } from "./public-work";
import { directory, getDiscipline } from "./disciplines";
import { experience, roleId } from "./profile";

// Headings describe the problem. Dates, contributions, status and sources live in the résumé data.
const topics: Record<string, string> = {
  "cua-thesis": "Human intervention in computer use agents",
  employed: "Backend engineering: keeping an employer job index current",
  "employed-mcp": "Developer tools: querying employer listings through MCP",
  "biofeedback-pilot": "Biofeedback: evaluating a closed-loop intervention",
  "biofeedback-validation": "ESP32 biofeedback with ECG, skin conductance and respiration",
  heliark: "Embedded firmware: telemetry for a solar race car",
  "solar-control": "Control systems: choosing a race pace on an energy budget",
  "fettle-voice": "Hospital voice agents with LiveKit, SIP and Asterisk",
  "vidur-pd": "Model serving: scheduling prefill and decoding",
  "causal-inference": "Causal inference: estimating effects when the regime is hidden",
  "teachafy-ocr": "Data engineering: resuming interrupted OCR jobs",
};

export const workSamples = publicWork.filter(entry => entry.id in topics).map(entry => ({
  ...entry, topic: topics[entry.id],
}));

export const sampleIndex = {
  person: { name: "Pulkit Kumar", id: personId, affiliation: "Manipal Institute of Technology", profiles },
  opportunities: siteUrl + "/contact",
  specialties: directory.map(({ slug, title }) => {
    const guide = getDiscipline(slug);
    return {
      title, url: siteUrl + "/work/" + slug, summary: guide.description,
      projects: guide.projects.map(p => p.id), roles: guide.roles.map(r => roleId(r.org)),
    };
  }),
  experience: experience.map(role => ({
    id: roleId(role.org), organization: role.org, title: role.title, start: role.date,
    end: role.end ?? (role.past ? role.date : "present"), contributions: role.notes,
    url: siteUrl + "/resume#" + roleId(role.org),
  })),
  samples: publicWork.map(entry => ({
    id: entry.id, topic: topics[entry.id] ?? entry.title, title: entry.title, date: entry.date, roleOrStatus: entry.context,
    contribution: entry.summary, url: siteUrl + (topics[entry.id] ? "/work#" : "/resume#") + entry.id,
    sources: entry.sources.map(source => ({ ...source, url: new URL(source.url, siteUrl).href })),
  })),
};
