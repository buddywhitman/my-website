import Link from "next/link";
import { displayDate } from "data/public-work";
import { workSamples } from "data/work";

export default function WorkSamples() {
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>Engineering and research</h1>
        <p>I’m Pulkit Kumar. At Fettle, our <a href="#fettle-voice">hospital voice system</a> cut the wait for a first reply from four seconds to under 800 milliseconds. At MIT Manipal, I co-authored a <a href="#biofeedback-validation">validation study of an ESP32 biofeedback device</a>. My <a href="#cua-thesis">undergraduate thesis proposal</a> asks how people can interrupt and correct a computer use agent.</p>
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
