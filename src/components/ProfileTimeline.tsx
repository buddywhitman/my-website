import Link from "next/link";
import { education, experience, roleId, roleSources } from "data/profile";
import { displayDate, type Area } from "data/public-work";

function Period({ start, end, expected, ongoing }: { start: string; end?: string; expected?: string; ongoing?: boolean }) {
  return <span className="evidence-period">
    <time dateTime={start}>{displayDate(start)}</time>
    {end ? <> to <time dateTime={end}>{displayDate(end)}</time></> : expected ? <> to <time dateTime={expected}>{displayDate(expected)}</time> (expected)</> : ongoing ? " to present" : null}
  </span>;
}

export function Experience({ area }: { area?: Area }) {
  const roles = area ? experience.filter((role) => role.areas.includes(area)) : experience;
  if (!roles.length) return null;
  return <section id="experience" className="evidence-section">
    <h2>Experience</h2>
    <ol className="evidence-list">
      {roles.map((role) => <li key={role.org} id={roleId(role.org)} className="evidence-row">
        <Period start={role.date} end={role.end} ongoing={!role.past} />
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
      {education.map(({ school, course, date, end, expected }) => <li key={school} className="evidence-row">
        <Period start={date} end={end} expected={expected} />
        <div><h3>{school}</h3><p>{course}</p></div>
      </li>)}
    </ol>
  </section>;
}
