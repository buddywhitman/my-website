import { personId, profiles, publicWork, siteUrl } from "./public-work";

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
  samples: workSamples.map(entry => ({
    topic: entry.topic, title: entry.title, date: entry.date, roleOrStatus: entry.context,
    contribution: entry.summary, url: siteUrl + "/work#" + entry.id,
    sources: entry.sources.map(source => ({ ...source, url: new URL(source.url, siteUrl).href })),
  })),
};
