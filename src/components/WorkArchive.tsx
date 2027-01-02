import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { archives, displayDate, publicWork, type Area } from "data/public-work";
import { Experience } from "components/ProfileTimeline";

export function trackPortfolioClick(kind: string, item: string) {
  const analytics = window as Window & { dataLayer?: Record<string, string>[] };
  analytics.dataLayer?.push({ event: "portfolio_click", portfolio_kind: kind, portfolio_item: item });
}

export function WorkList({ entries }: { entries: typeof publicWork }) {
  return (
    <ol className="evidence-list">
      {entries.map((entry) => (
        <li key={entry.id} id={entry.id} className="evidence-row">
          <time dateTime={entry.date}>{displayDate(entry.date)}</time>
          <div>
            <p className="evidence-kicker">{entry.context}</p>
            <h3>{entry.title}</h3>
            <p>{entry.summary}</p>
            {entry.sources.length > 0 && <ul className="evidence-links">
              {entry.sources.map(({ label, url }) => (
                <li key={url}><Link href={url} onClick={() => trackPortfolioClick(entry.publication ? "paper" : "source", entry.id)}>{label} <ArrowUpRight size={15} aria-hidden="true" /></Link></li>
              ))}
            </ul>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function WorkArchive({ area }: { area: Area }) {
  const { title, description } = archives[area];
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <section aria-labelledby="archive-title">
        <h2 id="archive-title">{area === "research" ? "Publications" : "Archive"}</h2>
        <WorkList entries={publicWork.filter((entry) => entry.areas.includes(area))} />
      </section>
      <Experience area={area} />
    </div>
  );
}
