import Link from "next/link";
import { displayDate } from "data/public-work";
import { workSamples } from "data/work";

export default function WorkSamples() {
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>Engineering and research</h1>
        <p>I’m Pulkit Kumar. These are problems I worked on at Guaq AI, Fettle, SolarMobil and MIT Manipal, alongside contributions to open-source projects. Each entry links to the paper, implementation or design notes.</p>
        <ul className="evidence-links">
          <li><Link href="/resume">Full résumé</Link></li>
          <li><Link href="/contact">Roles and research interests</Link></li>
          <li><a href="/work.json">Read as JSON</a></li>
        </ul>
      </header>
      <ol className="evidence-list">
        {workSamples.map(sample => (
          <li className="evidence-row" key={sample.id} id={sample.id}>
            <time dateTime={sample.date}>{displayDate(sample.date)}</time>
            <div>
              <p className="evidence-kicker">{sample.context}</p>
              <h2>{sample.topic}</h2>
              <p>{sample.summary}</p>
              <ul className="evidence-links">
                {sample.sources.map(source => <li key={source.url}><Link href={source.url}>{source.label}</Link></li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
