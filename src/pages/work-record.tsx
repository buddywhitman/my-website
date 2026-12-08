import Link from "next/link";
import { NextSeo } from "next-seo";
import { Education, Experience } from "components/ProfileTimeline";
import { WorkList } from "components/WorkArchive";
import { newestFirst, publicWork, siteUrl } from "data/public-work";

const projects = newestFirst([
  { date: "2026", title: "glance", detail: "Built garment search that combines image embeddings with category and color filters. Evaluated 2,010 generated queries. Those labels measure agreement with the dataset, not human relevance.", href: "https://github.com/buddywhitman/glance" },
  { date: "2026", title: "Guaq Events", detail: "Built event registration and management software alongside client work at Guaq AI." },
  { date: "2026", title: "HFT engine", detail: "Built a C++ order book and matching engine, kernel-bypass FIX intake, and an FPGA FIX parser. Measured 27 ns p99 on the hot matching path in a local microbenchmark, not exchange network latency." },
  { date: "2026", title: "Market OS", detail: "Built a research stack with 29 data fetchers, point-in-time features, and rules that guard against future-data leakage in backtests.", href: "/research" },
  { date: "2025", title: "Manipal Hackathon", detail: "Mentored and reviewed teams at TechTatva 2025 after working on the registration portal in 2024." },
  { date: "2024", title: "Manipal Open Source Society", detail: "Led hardware work and shared open hardware and embedded systems through campus talks.", href: "/talks" },
  { date: "2024", title: "Manipal The Talk Network", detail: "Worked on the student media website, including its React and GraphQL application." },
]);

export default function WorkRecord() {
  const title = "Work record";
  const description = "Pulkit Kumar's engineering and research record, with dates, results, code, and publications.";
  const canonical = siteUrl + "/work-record";

  return (
    <div className="evidence-page">
      <NextSeo title={title} description={description} canonical={canonical}
        openGraph={{ title, description, url: canonical }} />
      <header className="evidence-header">
        <h1>{title}</h1>
        <p>What I worked on, what I measured, and where to read the papers or try the code.</p>
        <ul className="evidence-links" aria-label="Work record sections">
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#publications-and-code">Publications and code</a></li>
          <li><a href="#education">Education</a></li>
        </ul>
      </header>
      <Experience />
      <section id="projects" className="evidence-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <ol className="evidence-list">
          {projects.map(({ date, title, detail, href }) => (
            <li className="evidence-row" key={title}>
              <time dateTime={date}>{date}</time>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
                {href && <p className="evidence-links"><Link href={href}>More about {title}</Link></p>}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="publications-and-code" className="evidence-section" aria-labelledby="publications-and-code-title">
        <h2 id="publications-and-code-title">Publications and code</h2>
        <WorkList entries={publicWork} />
      </section>
      <Education />
    </div>
  );
}
