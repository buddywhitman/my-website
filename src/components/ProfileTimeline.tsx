import Link from "next/link";
import { education, experience, roleSources } from "data/profile";
import type { Area } from "data/public-work";

const month = new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short", timeZone: "UTC" });
const label = (date: string) => date.length === 4 ? date : month.format(new Date(date + "-01"));
function Period({ start, end, ongoing }: { start: string; end?: string; ongoing?: boolean }) {
  return <span className="evidence-period">
    <time dateTime={start}>{label(start)}</time>
    {end ? <> to <time dateTime={end}>{label(end)}</time></> : ongoing ? " to present" : null}
  </span>;
}

export function Experience({ area }: { area?: Area }) {
  const roles = area ? experience.filter((role) => role.areas.includes(area)) : experience;
  if (!roles.length) return null;
  return <section id="experience" className="evidence-section">
    <h2>Experience</h2>
    <ol className="evidence-list">
      {roles.map((role) => <li key={role.org} className="evidence-row">
        <Period start={role.date} end={role.end} ongoing />
        <div>
          <p className="evidence-kicker">{role.title}</p>
          <h3>{role.org}</h3>
          <ul className="evidence-details">{role.notes.map((note) => <li key={note}>{note}</li>)}</ul>
          {roleSources[role.org] && <ul className="evidence-links">
            {roleSources[role.org]?.map(({ label, url }) => <li key={url}><Link href={url}>{label}</Link></li>)}
          </ul>}
        </div>
      </li>)}
    </ol>
  </section>;
}

export function Education() {
  return <section id="education" className="evidence-section">
    <h2>Education</h2>
    <ol className="evidence-list">
      {education.map(({ school, course, date, end }) => <li key={school} className="evidence-row">
        <Period start={date} end={end} ongoing={!end} />
        <div><h3>{school}</h3><p>{course}</p></div>
      </li>)}
    </ol>
  </section>;
}
