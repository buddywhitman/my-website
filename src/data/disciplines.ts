import { experience } from "./profile";
import { publicWork } from "./public-work";

type Discipline = {
  slug: string;
  title: string;
  description: string;
  question: string;
  answer: string;
  review: string;
  projects: string[];
  employers: string[];
  reading: [slug: string, title: string][];
};

const disciplines: Discipline[] = [
  {
    slug: "voice-ai", title: "Voice AI and hospital telephony",
    description: "As a founding engineer at Fettle, I moved hospital calls to LiveKit, SIP and Asterisk. The first audible greeting went from four seconds to under 800 ms.",
    question: "Where did the caller spend those four seconds?",
    answer: "A three-second wait sat in the echo cancellation path. We also warmed up the speech and language components once per worker and opened connections earlier. Timing the first model token would have missed the silence at the other end of the phone.",
    review: "I’d replay two calls after a deploy. Start with a fixed greeting on a cold worker. Then ask for a doctor’s availability on the same worker. Measure from pickup to audible speech for the first test, and from the end of the question to the answer for the second. The 800 ms figure covers the greeting alone.",
    projects: ["fettle-voice", "fettle-platform", "wake-word"], employers: ["Fettle"],
    reading: [["hello-world", "A hospital call from pickup to handoff"]],
  },
  {
    slug: "backend-data", title: "Backend engineering and data pipelines",
    description: "I lead engineering at Guaq AI. I built Employed, a job index spanning 50+ applicant tracking systems, and made it searchable through a CLI and MCP server.",
    question: "When should a job disappear from search?",
    answer: "A company with 200 openings can return an empty list because it stopped hiring, because its careers site changed, or because a worker read the wrong page. Treating all three as a successful refresh makes a broken parser look like a hiring freeze.",
    review: "I’d inspect the last successful fetch for that employer, the count of listings parsed and a direct application link together. Preserving those observations lets someone trace a stale result from an assistant’s Model Context Protocol query back to the employer. The December 2026 count below is a snapshot. It can’t tell you whether a particular opening is still live.",
    projects: ["employed", "employed-plugins", "employed-mcp", "guaq-events", "ticketing", "pylegend", "powerbi-sales"],
    employers: ["Guaq AI", "Student Council MIT, Manipal"],
    reading: [["when-a-job-listing-disappears", "Checking a missing listing"], ["the-last-ticket", "Testing a Redis reservation under contention"]],
  },
  {
    slug: "document-ai", title: "Forward-deployed engineering and document AI",
    description: "At DCPR AI I built search with page citations for zoning documents. At Teachafy Labs I packaged resumable PDF processing for OCR and translation.",
    question: "Can a planner still check a citation after a retry?",
    answer: "A search result can contain a perfectly fluent translation of the wrong page. I wrote regression tests after a PDF worker reused the last page. In this workflow the planner needs a route back to the original clause, so page identity has to survive OCR, translation and retries.",
    review: "Give each page a different phrase, interrupt page nine and restart the job on a second worker. Check the page numbers and phrases together. Then send the same request twice while the first worker still holds its lock. Counting output files alone misses both a repeated page and a duplicate call to a paid OCR service.",
    projects: ["regulatory-feed", "teachafy-ocr", "dcpr", "mahe-imagery"],
    employers: ["Teachafy Labs", "DCPR AI", "Guaq AI", "Manipal Academy of Higher Education"],
    reading: [["restart-a-document-at-page-nine", "How to resume a document at page nine"]],
  },
  {
    slug: "product-engineering", title: "Full-stack and mobile product engineering",
    description: "I built Android booking and payments at Fettle, led campus ticketing on Amazon EKS and measured how quickly a recommendation feed responded at Foodswipe.",
    question: "When can the interface say a booking succeeded?",
    answer: "At Fettle the work crossed a Kotlin and Compose app, Razorpay and a shared FastAPI backend. For Guaq Events I could isolate one particularly awkward moment in a booking flow. Two people can see the same final ticket until the server decides who holds it.",
    review: "With 1,000 tickets and 5,000 simulated buyers, the separate Redis read and decrement oversold by 6.7 to 14.9 percent. The Lua reservation oversold zero tickets in three trials. The next test I’d run is a successful payment followed by a lost response. A buyer opening the app again should be able to recover the booking without paying twice.",
    projects: ["guaq-events", "aqua-ventures", "fettle-platform", "unmuted-care", "foodswipe", "personal-publishing", "ticketing", "manipal-hackathon-portal", "mttn-publishing", "student-design", "project-fate", "flatcalc", "legacy-media", "vibecon"],
    employers: ["Fettle", "Guaq AI", "Foodswipe", "Student Council MIT, Manipal", "Manipal The Talk Network", "Project fATE", "Independent", "The Kraftr Culture"],
    reading: [["the-last-ticket", "The last ticket and the checkout timeout"]],
  },
  {
    slug: "applied-ml", title: "Applied ML and multimodal search",
    description: "I evaluated FashionCLIP retrieval on 2,010 queries and built a design tool at Teachafy Labs that connected generated product views to material costs.",
    question: "Does the red shirt have to be red?",
    answer: "Consider a photo of someone wearing a white shirt and red trousers. An image search can find both “red” and “shirt” in that photo and still give a shopper the wrong answer. I indexed individual garments and checked whether the requested category and colour belonged to the same crop.",
    review: "I’d keep a test set of outfits where the colour moves between garments. Compare the full photograph with the crops, then inspect which items changed rank. Fashionpedia annotations supplied the relevance labels in my evaluation. A shopper’s judgement of fit or style is a separate measurement.",
    projects: ["glance", "vizbag", "foodswipe", "regulatory-feed", "krop-ai"],
    employers: ["Teachafy Labs", "Foodswipe", "Krop AI"],
    reading: [["garment-search-is-about-bindings", "How to test colour and garment matching"]],
  },
  {
    slug: "inference", title: "LLM inference and GPU scheduling",
    description: "I proposed changes to Vidur and vLLM for prefill scheduling and KV cache transfer. My GPU work also includes GRPO rollouts using SLURM and MPI at Guaq AI.",
    question: "Should a long prompt yield to a running conversation?",
    answer: "A user reading a streamed reply notices a gap between words. A new user notices the wait for the first word. Breaking prompt processing into chunks gives the scheduler places to switch between them. My vLLM proposal asks whether a request should be able to yield partway through a chunk.",
    review: "Splitting prefill and decode across workers adds a transfer. I’d replay the same arrivals in Vidur, vary link bandwidth and plot time to first token alongside gaps between tokens. A simulation that moves the KV cache for free gives the split design a head start. The linked changes are proposals, with their upstream status shown below.",
    projects: ["vidur-pd", "vllm-flowprefill", "qokit", "anthropic-sdk", "dspark", "sglang-peagle"],
    employers: ["Guaq AI", "The Linux Foundation"], reading: [],
  },
  {
    slug: "developer-tools", title: "Developer tools and agent integrations",
    description: "I built a CLI and MCP server for Employed and a tool for moving coding sessions between agent clients. The plugin code and package are public.",
    question: "Can a second client pick up where the first stopped?",
    answer: "An exported transcript is enough for someone who wants to read an old decision. Someone who wants to keep working needs the destination client to recognise the session. In Harness Unify I separate the ability to read a format from the ability to write a resumable session.",
    review: "For a round trip I’d start a short task, include a tool result, switch clients and ask the second one to continue. Compare the resumed history with the export before giving the client another tool call. For Employed, the corresponding boundary is authorization. I implemented OAuth with PKCE and dynamic client registration so an MCP client can connect to the service.",
    projects: ["harness-unify", "employed-plugins", "employed-mcp", "anthropic-sdk", "pylegend", "schedul", "liquidcrystal"],
    employers: ["Guaq AI", "The Linux Foundation"], reading: [],
  },
  {
    slug: "quantitative-systems", title: "Low-latency C++ and quantitative systems",
    description: "I built a C++ order book, a FIX parser and a point-in-time backtesting pipeline. My local hot-cache match took 27 ns at p99.",
    question: "What does the 27 ns benchmark leave out?",
    answer: "The matching loop has the order in memory already. A market order crossing 100 levels took 11.6 microseconds at p99 in the same benchmark suite. A single number hides the amount of book state an order has to touch. Neither figure includes a trip to an exchange.",
    review: "I’d compare insert, cancel and crossing workloads separately before changing the data structure. In Market OS the timing problem is different. If an observation is dated Monday and published Wednesday, Tuesday’s strategy must run without it. Moving the publication timestamp past a decision is a useful test for accidental look-ahead.",
    projects: ["matching-engine", "market-os", "powerbi-sales", "causal-inference"], employers: [], reading: [],
  },
  {
    slug: "embedded-systems", title: "Embedded firmware and FPGA design",
    description: "I wrote STM32 display firmware at SolarMobil, built CAN and I2C controllers in Verilog at CoreEL and deployed ESP32 sensor drivers at Krop AI.",
    question: "What does a driver see when a sensor stops talking?",
    answer: "An old speed reading can look entirely reasonable. My work spans several places where that value can stall, from a peripheral on an I2C bus to a FreeRTOS task updating the display. On Heliark I worked on the STM32H750 driver display using TouchGFX. At CoreEL I brought up controllers on a Zynq-7000 FPGA and worked with verification engineers on timing.",
    review: "A bench test I’d start with is to freeze the input while leaving the display task running. Watch the last frame, the last successful receive time and the age the driver sees. Repeat with a slow display task and a live bus. The screen can look identical in both failures.",
    projects: ["heliark", "risc-v-core", "coreel", "krop-ai", "symbionic-acquisition", "liquidcrystal", "open-source-hardware", "student-robotics", "school-hardware", "thermoelectrics", "manipal-hackathon", "patent-interface"],
    employers: ["SolarMobil Manipal", "CoreEL Technologies", "Symbionic", "Krop AI", "Manipal Open Source Society", "SP Robotic Works"],
    reading: [["what-a-solar-race-controller-needs", "From telemetry to the driver display"]],
  },
  {
    slug: "vehicle-controls", title: "Solar EV controls and telemetry",
    description: "As systems head at SolarMobil Manipal, I led electronics and controls for Heliark and built a 40-step model predictive controller using CasADi and IPOPT.",
    question: "Would the fastest plan finish the race?",
    answer: "On a simulated 300 km course I replayed the plan every 100 metres. The car spent its battery reserve and kept spending. The shortfall against the five percent reserve amounted to 16 to 19 percent of pack capacity. That made the finish time useless for comparing strategies.",
    review: "I’d replay the speed commands against the energy budget before putting a recommendation on the dash. The telemetry warehouse used Parquet and BigQuery. I used a physics-informed LSTM and Kalman filtering to estimate drag and rolling resistance. Changing those estimates is one way to see how much of the apparent advantage survives the next run.",
    projects: ["heliark", "solar-control", "patent-cleaning", "patent-telemetry", "patent-interface", "esvc-awards"],
    employers: ["SolarMobil Manipal"], reading: [["what-a-solar-race-controller-needs", "Replaying the race plan"]],
  },
  {
    slug: "biosignals", title: "Biosignal processing and biofeedback",
    description: "At MIT Manipal I built software and visualizations for an ESP32 biofeedback system and co-authored two papers on measurement and guided breathing.",
    question: "Which results belong to the device and which to the intervention?",
    answer: "The validation study compared ECG, skin conductance and respiration against reference instruments. A guided breathing session helped us check that the pieces worked together. To ask whether practice changed resting measurements we needed a different comparison.",
    review: "In the pilot, 30 participants were assigned to adaptive feedback or fixed breathing. Both groups practised. I’d draw the twelve scheduled sessions between two resting measurements, at baseline and week four. That diagram keeps a change during a single exercise separate from a change that persists when the person sits down at rest.",
    projects: ["biofeedback-pilot", "biofeedback-validation", "vitals-monitor", "symbionic-acquisition"],
    employers: ["Manipal Institute of Technology", "Symbionic"],
    reading: [["reading-a-biofeedback-pilot", "Reading the pilot trial"], ["what-a-sensor-validation-can-tell-you", "Checking the measurement system"]],
  },
  {
    slug: "human-computer-interaction", title: "HCI research on computer use agents",
    description: "My undergraduate thesis proposal at MIT Manipal asks how people can interrupt, inspect and correct a computer use agent midway through a task.",
    question: "What should survive an interruption?",
    answer: "Ask an agent to move a folder of invoices, then correct the destination after it moves three files. A stop button can prevent the fourth move. The person still needs to know where the first three files went and whether the agent will handle them when it resumes.",
    review: "I propose comparing interfaces on the same tasks, introducing corrections at the same point in each run. Check the final file locations, count the actions the person repeats and time recovery from the correction. These are planned measurements. The published biofeedback work below is where I gained experience building software for participant studies.",
    projects: ["cua-thesis", "harness-unify", "biofeedback-pilot", "biofeedback-validation", "spatial-prototype"],
    employers: ["Manipal Institute of Technology"], reading: [["interruptible-computer-use", "The proposed comparison and its failure cases"]],
  },
  {
    slug: "causal-inference", title: "Causal inference for time series",
    description: "I ran 4,900 simulations of double machine learning under latent Markov confounding and built an air-quality benchmark calibrated to four Indian cities.",
    question: "Can a matrix look healthier when the estimate gets worse?",
    answer: "In one sweep the smallest eigenvalue rose from roughly 0.0028 to 0.199 while the hidden state became harder to recover. Mixing observations from different regimes can add variation to a group. The estimator can mistake that variation for information about the effect.",
    review: "Start with simulated data and the true regime labels. Change the labels while holding treatment and outcome fixed. Plot the error in the estimated effect next to the eigenvalue. The city data help calibrate the simulation. The known effect comes from the design of the simulation, so the result doesn’t establish an effect of pollution in any of the cities.",
    projects: ["causal-inference", "market-os"], employers: ["Manipal Institute of Technology"],
    reading: [["when-the-regime-is-hidden", "The hidden-regime experiment"]],
  },
];

export function getDiscipline(slug: string) {
  const item = disciplines.find(d => d.slug === slug);
  if (!item) throw new Error("Unknown discipline " + slug);
  const projects = publicWork.filter(w => item.projects.includes(w.id));
  const roles = experience.filter(r => item.employers.includes(r.org)).map(({ org, title }) => ({ org, title }));
  if (projects.length !== item.projects.length || roles.length !== item.employers.length) {
    throw new Error("Missing or duplicate project or employer in " + slug);
  }
  return { ...item, projects, roles };
}

export type WorkGuide = ReturnType<typeof getDiscipline>;
export const directory = disciplines.map(({ slug, title }) => ({ slug, title }));

export function relatedWork(article: string) {
  return directory.filter((_, i) => disciplines[i].reading.some(([slug]) => slug === article));
}
