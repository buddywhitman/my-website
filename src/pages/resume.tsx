import { resumeSkills } from "data/resume-skills";
import { Education, Experience } from "components/ProfileTimeline";
import { WorkList } from "components/WorkArchive";
import { publicWork } from "data/public-work";

export default function Resume() {
  return (
    <div className="evidence-page">
      <header className="evidence-header">
        <h1>Pulkit Kumar</h1>
        <p>I co-founded Guaq AI, built phone infrastructure at Fettle and led electronics and controls at SolarMobil Manipal.</p>
        <p>Electrical and electronics engineering undergraduate working on applied AI, embedded systems and computer use interfaces.</p>
        <ul className="evidence-links" aria-label="Résumé sections">
          <li><a href="#projects">Projects, publications and recognition</a></li>
          <li><a href="/work#areas">Engineering work by specialty</a></li>
          <li><a href="/contact">Contact and availability</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="https://github.com/buddywhitman/my-website/blob/main/docs/software-resume.pdf">Software Resume (PDF)</a></li>
          <li><a href="https://github.com/buddywhitman/my-website/blob/main/docs/hardware-resume.pdf">Hardware Resume (PDF)</a></li>
          <li><a href="#skills">Technical skills</a></li>
          <li><a href="#education">Education</a></li>
        </ul>
      </header>
      <section id="projects" className="evidence-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects, publications and recognition</h2>
        <WorkList entries={publicWork} />
      </section>
      <Experience />
      <Education />
      <section id="skills" className="evidence-section"><h2>Technical skills</h2>
        <dl className="resume-skills">{Object.entries(resumeSkills).map(([group, skills]) => <div key={group}><dt>{group}</dt><dd>{skills.join(", ")}</dd></div>)}</dl>
      </section>
    </div>
  );
}
