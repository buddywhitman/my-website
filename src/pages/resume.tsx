import { Printer } from "lucide-react";
import { WorkList } from "components/WorkArchive";
import { Education, Experience } from "components/ProfileTimeline";
import { email } from "data/profile";
import { publicWork } from "data/public-work";

export default function Resume() {
  return (
    <div className="evidence-page evidence-resume">
      <header className="evidence-header">
        <h1>Pulkit Kumar</h1>
        <p>Electrical and Electronics Engineering, Manipal Institute of Technology</p>
        <p><a href={"mailto:" + email}>{email}</a> · Bengaluru, India</p>
        <button className="evidence-print" type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" /> Print résumé</button>
      </header>
      <section aria-labelledby="resume-heading">
        <h2 id="resume-heading">Publications, releases, and contributions</h2>
        <WorkList entries={publicWork} />
      </section>
      <Experience />
      <Education />
    </div>
  );
}
