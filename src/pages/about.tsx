import Link from "next/link";
import { Education, Experience } from "components/ProfileTimeline";
import { profiles } from "data/public-work";

export default function About() {
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>About</h1>
        <p>I’m Pulkit Kumar. I co-founded Guaq AI and study electrical and electronics engineering at Manipal Institute of Technology. I’m based in Bengaluru, India.</p>
        <p>My papers with C. R. Srinivasan and S. Meenatchi Sundaram cover two parts of a biofeedback study: how we checked the sensors, and how we evaluated the intervention in a pilot trial.</p>
      </header>
      <nav className="evidence-links" aria-label="Work and profiles">
        <Link href="/research">Publications</Link>
        <Link href="/resume">Résumé</Link>
        <Link href={profiles.github}>GitHub</Link>
        <Link href={profiles.linkedin}>LinkedIn</Link>
        <Link href={profiles.orcid}>ORCID</Link>
      </nav>
      <Experience />
      <Education />
    </div>
  );
}
