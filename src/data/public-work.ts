export const siteUrl = "https://buddywhitman.tech";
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
  "open-source": { title: "Open Source", description: "Published packages, plugin code, and upstream pull requests with their status." },
  talks: { title: "Talks", description: "Slides and talks from public events." },
} as const;

export type Area = keyof typeof archives;
export type Work = {
  id: string;
  date: string;
  title: string;
  context: string;
  summary: string;
  areas: Area[];
  sources: { label: string; url: string }[];
  kind?: "project" | "manuscript" | "patent" | "recognition";
  publication?: { journal: string; doi: string };
};

export function newestFirst<T extends { date: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function displayDate(date: string) {
  if (date.length === 4) return date;
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric", month: "short", day: date.length === 10 ? "numeric" : undefined, timeZone: "UTC",
  }).format(new Date(date));
}

export const publicWork = newestFirst<Work>([
  {
    id: "sedvik-site", date: "2026-12-14",
    title: "Sedvik Industries website", context: "Client website",
    summary: "Built the website for a roll-forming machine manufacturer, with pages for five industries and structured data for search.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Sedvik Industries website", url: "https://sedvik.com/" }],
  },
  {
    id: "harness-unify", date: "2026-12-03",
    title: "Harness Unify", context: "Open-source developer tool",
    summary: "Built a tool to search coding agent sessions, convert their history and resume work across clients including Claude Code and Codex. The repository lists which clients can read or resume a session.",
    kind: "project", areas: ["software", "open-source"],
    sources: [{ label: "Session formats and source", url: "https://github.com/buddywhitman/harness-unify" }],
  },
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
    id: "vidur-pd", date: "2026-06-11",
    title: "Disaggregated prefill and decoding in Vidur", context: "Open pull request",
    summary: "Proposed a scheduler that separates prefill from decoding and accounts for KV cache transfer.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/microsoft/vidur/pull/80" }],
  },
  {
    id: "vllm-flowprefill", date: "2026-06-07",
    title: "FlowPrefill for the vLLM scheduler", context: "Open pull request",
    summary: "Proposed preempting prefill within chunks rather than waiting for a chunk to finish.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/vllm-project/vllm/pull/44794" }],
  },
  {
    id: "sglang-peagle", date: "2026-06-07",
    title: "Parallel speculative drafting in SGLang", context: "Closed pull request",
    summary: "Prototyped parallel drafting for SGLang with a Triton kernel that prepares the draft inputs together.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/sgl-project/sglang/pull/27498" }],
  },
  {
    id: "biofeedback-validation",
    date: "2026-04-01",
    title: "Technical validation of a multimodal emotion-adaptive biofeedback system for autonomic regulation using guided breathing",
    context: "Co-author / Scientific Reports",
    summary: "I built the study software, graphical interface and data visualizations. We checked ECG, skin conductance, and respiration measurements from an ESP32-based system against references, then ran one guided-breathing session to test feasibility.",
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

  {
    id: "dspark", date: "2026-07-13",
    title: "Speculative decoding checkpoint support in SGLang", context: "Closed pull request",
    summary: "Proposed support for a checkpoint convention that includes an extra token in the draft block.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/sgl-project/sglang/pull/30982" }],
  },
  {
    id: "qokit", date: "2026-06-11",
    title: "On-demand Ising terms in QOKit", context: "Open pull request",
    summary: "Proposed computing each Ising energy term on demand in a GPU kernel to avoid materializing the full diagonal.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/jpmorganchase/QOKit/pull/139" }],
  },
  {
    id: "pylegend", date: "2026-06-11",
    title: "Additional primitive types in PyLegend", context: "Open pull request",
    summary: "Proposed support for Time, Variant and Binary primitive types.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/finos/pylegend/pull/311" }],
  },
  {
    id: "anthropic-sdk", date: "2026-06-08",
    title: "Streaming response handling in the Anthropic Python SDK", context: "Open pull request",
    summary: "Proposed a lower-allocation path for collecting the final message from a stream.",
    areas: ["software", "open-source"],
    sources: [{ label: "Pull request", url: "https://github.com/anthropics/anthropic-sdk-python/pull/1663" }],
  },
  {
    id: "schedul", date: "2023-12-28",
    title: "schedul.io", context: "Public prototype",
    summary: "Sketched how messages from chat platforms could become calendar events, with adapters for several providers.",
    areas: ["software", "open-source"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/schedul.io" }],
  },
  {
    id: "flatcalc", date: "2021-05-19",
    title: "FlatCalc", context: "Early software project",
    summary: "Built a Java CLI for estimating a property budget from taxes, bank fees and monthly loan payments.",
    areas: ["software", "open-source"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/flatcalc" }],
  },
  {
    id: "wake-word", date: "2020-07-13",
    title: "Wake-word recognition", context: "Early machine learning project",
    summary: "Built a record, train and listen pipeline for a custom wake word.",
    areas: ["software", "open-source"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/WakeWord_Recognition" }],
  },
  {
    id: "cua-thesis", date: "2026-12",
    title: "Computer use agents you can interrupt", context: "Undergraduate thesis proposal",
    summary: "Designed a study of whether visible progress and interrupt controls help people finish and recover from tasks delegated to a computer use agent. Proposed measuring task success, correction cost, and recovery after an interruption.",
    kind: "project", areas: ["research", "software"],
    sources: [{ label: "Read the design notes", url: "/blog/interruptible-computer-use" }],
  },
  {
    id: "employed", date: "2026-12",
    title: "Employed", context: "Guaq AI / product engineering",
    summary: "Built a job index from employers’ applicant tracking systems. In December 2026 the index covered more than 700,000 listings across over 30,000 companies and more than 50 applicant tracking systems. Built freshness checks, a recruiter contacts workflow, and a CLI and MCP interface.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Search Employed", url: "https://jobs.guaqai.me" }, { label: "Ingestion code", url: "https://github.com/buddywhitman/resume-cv" }, { label: "How listings are verified", url: "/blog/when-a-job-listing-disappears" }],
  },
  {
    id: "causal-inference", date: "2026-10",
    title: "Reliable Causal Estimation under Latent Markov Confounding", context: "MIT Manipal / first-author manuscript submitted to AISTATS 2027",
    summary: "Ran 4,900 simulations and built an air-quality benchmark calibrated to Delhi, Mumbai, Bengaluru and Kolkata. The model of confounding bias agreed with measured displacement to within 2% across 42 simulation settings.",
    kind: "manuscript", areas: ["research", "software"],
    sources: [{ label: "Manuscript, code and data", url: "https://github.com/buddywhitman/aqi-informatics-india" }, { label: "Read about the estimator and its limits", url: "/blog/when-the-regime-is-hidden" }],
  },
  {
    id: "powerbi-sales", date: "2026-10-11",
    title: "Sales analysis in Power BI", context: "Independent project",
    summary: "Generated a six-page Power BI model and 38 DAX measures from versioned definitions. Tested the business logic against fixture data before relying on the dashboard.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/powerbi-sales-performance" }],
  },
  {
    id: "guaq-events", date: "2026-09",
    title: "Guaq Events", context: "Guaq AI / product engineering",
    summary: "Built event registration and management workflows, including the organiser’s view of signups and the attendee’s path from the public page to registration.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Redis reservation benchmark", url: "/blog/the-last-ticket" }],
  },
  {
    id: "aqua-ventures", date: "2026-09",
    title: "Aqua Ventures Coorg", context: "Guaq AI / client website",
    summary: "Built a direct-to-consumer storefront and a concierge for product questions. Also worked on sites for BNVCA and Synovatech and prototypes for other industries.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Aqua Ventures website", url: "https://www.aquaventures.in/" }],
  },
  {
    id: "regulatory-feed", date: "2026-07",
    title: "Regulatory change feed", context: "Guaq AI / client engineering",
    summary: "Built a feed covering the Federal Register, eCFR and more than 50 US state agencies. In my project evaluation, LegalBERT classified topics with over 95% accuracy. Changes appeared for review in under 15 minutes. Reviewers could open the underlying notices.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "heliark", date: "2026-08",
    title: "Heliark solar electric race car", context: "SolarMobil Manipal / electronics and controls",
    summary: "Led electronics and controls, wrote over 12,000 lines of C and C++ firmware, including STM32H750 display work in FreeRTOS and TouchGFX, and built a telemetry warehouse. Used a physics-informed LSTM and Kalman filtering to estimate rolling resistance and drag from race data.",
    kind: "project", areas: ["hardware", "software", "research"],
    sources: [{ label: "STM32 display firmware", url: "https://github.com/solarmobil/stm32h750b-dk" }],
  },
  {
    id: "glance", date: "2026-07-18",
    title: "glance garment retrieval", context: "Independent project / retrieval evaluation",
    summary: "Indexed garment crops with FashionCLIP and checked category and colour on the same item. Evaluated 2,010 generated queries using labels from Fashionpedia as a proxy for relevance.",
    kind: "project", areas: ["software", "research"],
    sources: [{ label: "Retrieval code and benchmark", url: "https://github.com/buddywhitman/multimodal-fashion-retrieval" }, { label: "Retrieval and evaluation notes", url: "/blog/garment-search-is-about-bindings" }],
  },
  {
    id: "matching-engine", date: "2026-07-08",
    title: "Order book and matching engine", context: "Independent project / local benchmark",
    summary: "Built a C++ matching engine, a kernel-bypass FIX intake path, and an FPGA FIX parser. The matching loop measured 27 ns p99 in a local microbenchmark. Exchange and network latency were outside the measurement.",
    kind: "project", areas: ["software", "hardware"],
    sources: [{ label: "C++ order book and benchmarks", url: "https://github.com/buddywhitman/hft-engine" }],
  },
  {
    id: "vizbag", date: "2026-07-07",
    title: "VizBag fashion design prototype", context: "Fashion tooling / prototype",
    summary: "Used 3D templates and ControlNet to produce six views of a bag design. Connected the generated spec to a bill of materials and added tests for costing rules.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "market-os", date: "2026-07-03",
    title: "Market OS", context: "Independent project / quantitative research tooling",
    summary: "Built 29 data fetchers and a research pipeline with point-in-time features. Added rules that prevent records published after a decision from entering a backtest for that decision.",
    kind: "project", areas: ["software", "research"],
    sources: [{ label: "Market OS source", url: "https://github.com/buddywhitman/market-os" }],
  },
  {
    id: "fettle-voice", date: "2026-06-24",
    title: "Multilingual voice infrastructure", context: "Fettle / founding engineer",
    summary: "Moved hospital phone workflows to self-hosted LiveKit, SIP, and Asterisk. In our deployment, the wait for the first reply fell from four seconds to under 800 milliseconds. CPU use fell by 30%.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Voice system write-up", url: "/blog/hello-world" }],
  },
  {
    id: "fettle-platform", date: "2026-06",
    title: "Fettle platform, Amor Diagnostics and Team Thrive", context: "Fettle / founding engineer",
    summary: "Consolidated four products onto FastAPI. Built Android booking and payments for Amor Diagnostics, contributed to the Team Thrive wellness platform, and built a clinician handoff for a teledermatology consultation flow.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "bnvca-site", date: "2026-05",
    title: "BNVCA accounting practice website", context: "Guaq AI / client website",
    summary: "Built service pages and a contact form for a Mumbai accounting practice. Turned firm documents into structured team profiles and added local business metadata.",
    kind: "project", areas: ["software"],
    sources: [{ label: "B.N. Vaidya & Associates website", url: "https://www.bnvca.co.in/" }],
  },
  {
    id: "synovatech-site", date: "2026-05",
    title: "Synovatech website", context: "Guaq AI / client website",
    summary: "Edited site content for Synovatech on an existing website scaffold.",
    kind: "project", areas: ["software"], sources: [],
  },
  {
    id: "solar-control", date: "2026-04-23",
    title: "Data Driven MPC for Solar Electric Vehicle Racing Under Dynamic Traffic and Weather Constraints", context: "First author / accepted at IEEE VTC 2026-Spring / unpublished",
    summary: "Built a 40-step race strategy controller with CasADi and IPOPT using XBee telemetry. Accepted for IEEE VTC. The conference programme records the acceptance.",
    kind: "manuscript", areas: ["research", "hardware"],
    sources: [{ label: "IEEE VTC accepted papers", url: "https://events.vtsociety.org/vtc2026-spring/wp-content/uploads/sites/47/2026/03/VTC2026-Accepted-Papers.pdf#page=14" }, { label: "Race strategy write-up", url: "/blog/what-a-solar-race-controller-needs" }],
  },
  {
    id: "unmuted-care", date: "2026-03",
    title: "Unmuted Care", context: "Independent project / prototype",
    summary: "Built a React and Firebase prototype for student counseling, with intake, emotional check-ins, counselor availability, appointments and payments. I used Playwright to test the main student and counselor workflows.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "guaq-industry-demos", date: "2026-03",
    title: "Guaq AI industry demos", context: "Guaq AI / interactive prototypes",
    summary: "Built eight sales demos for hospitality, real estate, food service, retail, finance, education, government and events. The prototypes included a hotel concierge simulator, a lead pipeline for brokers and separate views for event venues and promoters.",
    kind: "project", areas: ["software"], sources: [],
  },
  {
    id: "vidya-tuition", date: "2025-12",
    title: "Shirorekha website", context: "Guaq AI / client website",
    summary: "Added a consultation form, a mobile contact bar and a WhatsApp contact link for the Hindi academy formerly known as Vidya Tuition.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Shirorekha website", url: "https://shirorekha.com/" }],
  },
  {
    id: "teachafy-ocr", date: "2025-12",
    title: "Distributed PDF processing", context: "Teachafy Labs / open-source package",
    summary: "Packaged the distributed PDF processing approach I had built at DCPR. It runs OCR and translation page by page across workers and uses Redis locks, shared rate limits, resumable jobs and a dead-letter queue to handle interruptions and failures.",
    kind: "project", areas: ["software", "open-source"],
    sources: [{ label: "PyPI package", url: "https://pypi.org/project/dist-gcs-pdf-processing/" }, { label: "Source code", url: "https://github.com/buddywhitman/dist-gcs-pdf-processing" }],
  },
  {
    id: "manipal-hackathon", date: "2025-10-08",
    title: "TechTatva project mentoring", context: "Campus engineering and mentoring",
    summary: "Mentored teams and reviewed projects at TechTatva 2025. Built the projection display for M#, the event's bug bounty competition.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "vitals-monitor", date: "2025-07",
    title: "Networked vital-signs monitor", context: "MIT Manipal / prototype",
    summary: "Prototyped on-device beat detection on ESP32 and streamed readings through Firebase to a browser dashboard built with SciChart. Piloted the workflow at Kasturba Medical College.",
    kind: "project", areas: ["hardware", "research", "software"],
    sources: [],
  },
  {
    id: "symbionic-acquisition", date: "2025-06",
    title: "Multichannel biosignal acquisition", context: "Symbionic / firmware engineering",
    summary: "Built an ESP32 acquisition pipeline for EMG and EEG and ran signal classifiers on Jetson Orin. My project tests recorded about 95% classification accuracy, subsecond inference and power draw of 30 W or less.",
    kind: "project", areas: ["hardware"],
    sources: [],
  },
  {
    id: "foodswipe", date: "2025-06",
    title: "Foodswipe recommendations", context: "Foodswipe / founding engineer",
    summary: "Built a dish recommendation feed and measured engagement and browser performance. Recorded p75 LCP of 1.97 seconds and INP of 120 milliseconds on the dish feed.",
    kind: "project", areas: ["software"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/foodswipe" }],
  },
  {
    id: "mahe-imagery", date: "2025-04",
    title: "Coastal infrastructure imagery analysis", context: "MAHE / policy research",
    summary: "Analysed satellite imagery of Indian Ocean coastal infrastructure for a policy white paper.",
    kind: "project", areas: ["research"],
    sources: [],
  },
  {
    id: "thermoelectrics", date: "2025",
    title: "Thermoelectric energy harvesting", context: "Independent literature review",
    summary: "Compared candidate thermoelectric materials and studied the thermal-gradient and packaging constraints that affect small energy-harvesting systems.",
    kind: "project", areas: ["hardware", "research"],
    sources: [],
  },
  {
    id: "spatial-prototype", date: "2025",
    title: "Spatial computing prototypes", context: "Independent exploration",
    summary: "Explored depth sensing and spatial feedback for interfaces that respond to what a person is looking at or doing.",
    kind: "project", areas: ["hardware", "research"],
    sources: [],
  },
  {
    id: "ticketing", date: "2025-11",
    title: "Campus event ticketing", context: "MIT Student Council / development lead",
    summary: "Led the Amazon EKS ticketing system for campus events. The service handled about 50,000 monthly active users and recorded 99.99% uptime during traffic bursts. I used JMeter to test more than 100,000 requests per hour and reduced time to first byte by 250 ms with edge caching.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "manipal-hackathon-portal", date: "2024",
    title: "Manipal Hackathon registration", context: "Campus engineering",
    summary: "Built registration and event pages for over 100 teams. At peak the portals recorded more than 35,000 daily active users. I used code splitting and CDN delivery to cut first contentful paint by 68%.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "mttn-publishing", date: "2024",
    title: "Student media publishing", context: "Manipal The Talk Network / web development",
    summary: "Worked on the React and GraphQL site for Manipal’s student media team. The site reached over 260,000 monthly active users, and I improved first contentful paint by 510 ms.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "dcpr", date: "2024-12",
    title: "Planning document search and worksite workflows", context: "DCPR AI / forward-deployed engineering",
    summary: "Built search over zoning documents with page citations, integrated Frappe, Supabase and WhatsApp for worksite workflows, and replaced sequential OCR processing with page-parallel workers. Project records put the resulting OCR and translation output above 50 TB.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "risc-v-core", date: "2024-11-13",
    title: "RISC-V core prototype", context: "Independent hardware project",
    summary: "Implemented and tested a RISC-V processor core in hardware description code.",
    kind: "project", areas: ["hardware", "open-source"],
    sources: [{ label: "Source code", url: "https://github.com/buddywhitman/risc-v-core" }],
  },
  {
    id: "krop-ai", date: "2024-11",
    title: "Crop sensing firmware", context: "Krop AI / embedded engineering",
    summary: "Wrote I2C probe drivers on ESP32 and deployed crop-health models on Jetson Nano.",
    kind: "project", areas: ["hardware"],
    sources: [],
  },
  {
    id: "coreel", date: "2024-06",
    title: "FPGA interface controllers", context: "CoreEL Technologies / digital design",
    summary: "Designed CAN and I2C controllers in Verilog, brought them up on Zynq-7000, and worked with verification engineers to close timing.",
    kind: "project", areas: ["hardware"],
    sources: [],
  },
  {
    id: "project-fate", date: "2021-12",
    title: "Surplus food redistribution", context: "Project fATE / founding engineer",
    summary: "Led development of a Flutter app with Firebase and Maps for redirecting surplus food.",
    kind: "project", areas: ["software"],
    sources: [],
  },
  {
    id: "student-robotics", date: "2019-05",
    title: "Student robotics and bootloader work", context: "SP Robotic Works",
    summary: "Built biped, rover and octapod robots. Wrote a bootloader for Raspberry Pi 3B+.",
    kind: "project", areas: ["hardware"],
    sources: [],
  },
  {
    id: "esvc-awards", date: "2025",
    title: "Best Engineering Design and Fastest Acceleration", context: "Electric Solar Vehicle Championship / SolarMobil Manipal",
    summary: "The team also received recognition for vehicle ergonomics and innovation and finished third overall.",
    kind: "recognition", areas: ["hardware"],
    sources: [{ label: "Race car and controls", url: "/resume#heliark" }],
  },
  {
    id: "vibecon", date: "2025",
    title: "Top 10 at VibeCon", context: "Emergent x Y Combinator / hackathon",
    summary: "Placed eighth in the VibeCon hackathon.",
    kind: "recognition", areas: ["software"],
    sources: [],
  },
  {
    id: "school-hardware", date: "2019",
    title: "School electronics and robotics projects", context: "Early hardware projects",
    summary: "Built an Arduino-controlled electric skateboard and a Raspberry Pi search-and-rescue robot with environmental sensors. Also built sensor and actuator prototypes for school demonstrations.",
    areas: ["hardware"], kind: "project", sources: [],
  },
  {
    id: "personal-publishing", date: "2026",
    title: "Independent publishing sites", context: "Personal projects",
    summary: "Built an essays and podcast site with Markdown publishing, topic tagging and an interactive map of related posts. Built a separate musician site.",
    areas: ["software"], kind: "project", sources: [{ label: "2wenzy site code", url: "https://github.com/buddywhitman/2wenzy" }],
  },
  {
    id: "legacy-media", date: "2020",
    title: "The Teen Business Podcast", context: "Audio editing and branding",
    summary: "Edited podcast episodes and worked on the show's branding and visual material.",
    areas: [], kind: "project", sources: [],
  },
  {
    id: "student-design", date: "2023",
    title: "Club and team projects at Manipal", context: "Student work",
    summary: "Built a student chapter site with a teammate and took part in technical work and workshops with campus groups.",
    areas: ["software"], kind: "project", sources: [],
  },
  {
    id: "patent-cleaning", date: "2025-08-22",
    title: "Automated robotic solar panel cleaning", context: "Indian patent application 202541079610",
    summary: "Provisional patent application filed with the Indian Patent Office.",
    kind: "patent", areas: ["research", "hardware"],
    sources: [{ label: "Indian Patent Office application record", url: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus?appNumber=202541079610" }],
  },
  {
    id: "patent-telemetry", date: "2025-07-05",
    title: "Long-range telemetry and observability for solar electric vehicles", context: "Indian patent application 202541064383",
    summary: "Provisional patent application filed with the Indian Patent Office.",
    kind: "patent", areas: ["research", "hardware"],
    sources: [{ label: "Indian Patent Office application record", url: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus?appNumber=202541064383" }],
  },
  {
    id: "patent-interface", date: "2025-05-24",
    title: "Adaptive interface for electric vehicle control and monitoring", context: "Indian patent application 202541050036",
    summary: "Provisional patent application filed with the Indian Patent Office.",
    kind: "patent", areas: ["research", "hardware"],
    sources: [{ label: "Indian Patent Office application record", url: "https://iprsearch.ipindia.gov.in/PublicSearch/PublicationSearch/ApplicationStatus?appNumber=202541050036" }],
  },
]);

export function workCard(entry: Work) {
  return {
    name: entry.title,
    kicker: displayDate(entry.date) + " / " + entry.context,
    description: entry.summary,
    tags: entry.areas.map((group) => archives[group].title),
    link: entry.sources[0]?.url ?? "/resume#" + entry.id,
  };
}
