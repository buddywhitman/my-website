import { newestFirst, type Area } from "./public-work";

type Role = {
  org: string;
  title: string;
  date: string;
  end?: string;
  areas: Area[];
  notes: string[];
};

export const email = "pulkitindia5@gmail.com";

export const roleSources: Record<string, { label: string; url: string }[] | undefined> = {
  "The Linux Foundation": [
    { label: "PyTorch Foundation", url: "https://pytorch.org/foundation/" },
    { label: "RISC-V International", url: "https://riscv.org/" },
  ],
  "Guaq AI": [
    { label: "Employed", url: "https://jobs.guaqai.me" },
  ],
  "Fettle": [
    { label: "Fettle website", url: "https://www.letsfettle.com" },
  ],
  "Teachafy Labs": [
    { label: "OCR package on PyPI", url: "https://pypi.org/project/dist-gcs-pdf-processing/" },
    { label: "OCR source code", url: "https://github.com/buddywhitman/dist-gcs-pdf-processing" },
  ],
  "Manipal Institute of Technology": [
    { label: "Publications", url: "/research" },
    { label: "Air-quality code", url: "https://github.com/buddywhitman/aqi-informatics-india" },
  ],
  "Symbionic": [
    { label: "Symbionic website", url: "https://www.symbionic.co" },
  ],
  "Foodswipe": [
    { label: "GitHub repository", url: "https://github.com/buddywhitman/foodswipe" },
  ],
  "Krop AI": [
    { label: "Krop AI website", url: "https://kropai.com" },
  ],
  "CoreEL Technologies": [
    { label: "CoreEL website", url: "https://coreel.com" },
  ],
  "SolarMobil Manipal": [
    { label: "Team website", url: "https://www.solarmobilmanipal.org" },
    { label: "STM32 display firmware", url: "https://github.com/solarmobil/stm32h750b-dk" },
  ],
  "SP Robotic Works": [
    { label: "SP Robotic Works website", url: "https://sprw.in" },
  ],
};

export const experience = newestFirst<Role>([
  { org: "The Linux Foundation", title: "Working Group Member", date: "2026-09", areas: ["open-source"], notes: ["Participate in the PyTorch Foundation Accelerator Integration and Ecosystem Tools groups and RISC-V International working groups."] },
  { org: "Guaq AI", title: "Co-Founder", date: "2026-07", areas: ["software", "open-source"], notes: [
    "Built Employed, an index of jobs from employer applicant tracking systems. Grew a measured snapshot from 42,900 to 616,000 verified listings in nine weeks. Published the CLI and MCP server with OAuth and PKCE.",
    "Reduced feed latency by a factor of 22. Used a manifest derived from Python syntax trees to catch stale deployment files and ran 1,957 unit tests in 25 seconds in CI.",
    "Built a feed that reads US federal and state regulatory sources, classifies notices, and routes changes to reviewers within 15 minutes.",
    "Worked on splitting prefill and decode for model serving, measuring KV cache transfer, and running GRPO rollouts on GPU clusters using SLURM and MPI.",
    "Built a D2C storefront and concierge for Aqua Ventures Coorg, event software, and website demos across ten industries.",
  ] },
  { org: "Fettle", title: "Founding Engineer", date: "2026-01", end: "2026-06", areas: ["software"], notes: [
    "Replaced managed telephony with self-hosted LiveKit, SIP, and Asterisk for hospital calls. Cut first reply from four seconds to under 800 ms and CPU use by 30%. Built call routing, handoffs, and booking in more than ten languages.",
    "After a May outage, moved voice services to host networking and built model files into deployment images.",
    "Consolidated four products onto a FastAPI backend. Built a LangGraph teledermatology consultation flow and Amor Diagnostics booking on Android with Kotlin, Compose, and Razorpay. Also worked on the Team Thrive wellness platform.",
  ] },
  { org: "Teachafy Labs", title: "Machine Learning Engineer", date: "2025-07", end: "2025-12", areas: ["software"], notes: [
    "Built a page-parallel OCR and translation pipeline for government documents, with retries, resumable processing, and rate limits shared across workers.",
    "Wrote regression tests for a bug that reused the last page of a PDF and a lock that let duplicate requests through.",
    "Built a fashion design tool that generated six views from 3D templates with FLUX and ControlNet and priced bills of materials against inventory.",
  ] },
  { org: "Manipal Institute of Technology", title: "Undergraduate Research Assistant", date: "2025-06", areas: ["research", "hardware"], notes: [
    "Co-authored two biofeedback papers. Worked on ECG and EMG filtering, Pan-Tompkins beat detection, IMU respiration measurement, and preparing code and data for a 30-participant study.",
    "Built a vital-signs monitor with on-device beat detection, Firebase streaming, and a browser dashboard. Ran a pilot at Kasturba Medical College.",
    "Tested a posterior-adjusted, regime-aware double machine learning estimator under latent Markov confounding. Ran 4,900 simulations and built a benchmark calibrated with Indian air quality data. Submitted the manuscript for review.",
    "Used an LSTM and a Kalman filter to estimate rolling resistance and aerodynamic drag from race telemetry.",
  ] },
  { org: "Symbionic", title: "Firmware Engineer", date: "2025-04", end: "2025-06", areas: ["hardware"], notes: [
    "Built a multichannel EMG and EEG acquisition pipeline on ESP32 and ran signal classifiers on Jetson Orin.",
  ] },
  { org: "Foodswipe", title: "Founding Engineer", date: "2025-01", end: "2025-06", areas: ["software"], notes: [
    "Built a food recommendation system that received 85% positive feedback. Measured p75 LCP of 1.97 seconds, INP of 120 ms, and CLS of 0.06 on the dish feed.",
  ] },
  { org: "Student Council MIT, Manipal", title: "Dev Team Lead", date: "2024-12", end: "2025-11", areas: ["software"], notes: [
    "Led event ticketing development on AWS ECS and Fargate. Load-tested over 100,000 requests per hour with JMeter, added edge caching, and cut time to first byte by 2.5 seconds.",
  ] },
  { org: "Manipal Academy of Higher Education", title: "Undergraduate Research Assistant", date: "2024-12", end: "2025-04", areas: ["research"], notes: [
    "Analyzed satellite imagery of Indian Ocean coastal infrastructure for a policy white paper.",
  ] },
  { org: "Krop AI", title: "Embedded Software Engineer", date: "2024-09", end: "2024-11", areas: ["hardware"], notes: [
    "Wrote ESP32 drivers for I2C probes and deployed crop-health models on Jetson Nano boards.",
  ] },
  { org: "DCPR AI", title: "Forward Deployed Engineer", date: "2024-07", end: "2024-12", areas: ["software"], notes: [
    "Built search over legal and zoning documents with page citations, and replaced a sequential workflow with page-parallel Python workers.",
    "Built a Frappe and Supabase sync, WhatsApp routing, and opt-in attendance for worksites.",
    "Tested garment retrieval using per-garment image embeddings and category and color matching.",
  ] },
  { org: "CoreEL Technologies", title: "Digital Design Engineer", date: "2024-04", end: "2024-06", areas: ["hardware"], notes: [
    "Designed CAN and I2C controllers in Verilog and brought them up on a Zynq-7000 FPGA. Worked with the verification team to close timing.",
  ] },
  { org: "SolarMobil Manipal", title: "Systems Head", date: "2023-09", end: "2026-08", areas: ["hardware", "software"], notes: [
    "Led electronics and controls for Heliark. Wrote STM32H750 display firmware using FreeRTOS and TouchGFX.",
    "Built a telemetry warehouse in Parquet and BigQuery. Ran a 40-step race strategy controller with CasADi and IPOPT on Raspberry Pi 5, using live XBee data. The controller paper was accepted at IEEE VTC.",
    "Reviewed firmware and mentored about 15 team members. The team earned engineering design and acceleration awards and podium finishes. Three patent applications are listed on the research page.",
  ] },
  { org: "The Kraftr Culture", title: "Founder's Office", date: "2023-08", end: "2024-01", areas: [], notes: [
    "Prepared investor decks and represented the fashion brand in meetings with investors.",
  ] },
  { org: "Project fATE", title: "Founding Engineer", date: "2021-06", end: "2021-12", areas: ["software"], notes: [
    "Led development of a Flutter app for redistributing surplus food. The app used Firebase and Maps.",
  ] },
  { org: "SP Robotic Works", title: "Student Researcher", date: "2018-06", end: "2019-05", areas: ["hardware"], notes: [
    "Built biped, rover, and octapod robots and wrote a Raspberry Pi 3B+ bootloader. Placed in two events at Robo Expo 2019.",
  ] },
]);

export const education = [
  { school: "Manipal Institute of Technology", course: "BTech, Electrical and Electronics Engineering", date: "2023-07" },
  { school: "St. Francis De Sales Public School", course: "High School Diploma, Computer Science", date: "2017-06", end: "2023-05" },
  { school: "Primrose Schools Chennai", course: "Middle School, Science", date: "2010", end: "2017" },
];
