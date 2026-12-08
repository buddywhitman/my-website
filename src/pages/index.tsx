import Image from "next/image";
import Link from "next/link";
import { WorkList } from "components/WorkArchive";
import { publicWork } from "data/public-work";

export default function Home() {
  return (
    <div className="evidence-page">
      <header className="evidence-hero">
        <Image src="/hero_2026.webp" alt="" fill sizes="100vw" preload />
        <div className="evidence-header">
          <p className="evidence-kicker">buddywhitman</p>
          <h1>Pulkit Kumar</h1>
          <p>I co-founded Guaq AI, built Employed, and co-authored two studies on biofeedback at Manipal Institute of Technology.</p>
          <nav className="evidence-links" aria-label="Portfolio shortcuts">
            <Link href="/research">Read the papers</Link>
            <Link href="/software">See the software</Link>
            <Link href="/contact">Contact me</Link>
            <Link href="/about">Experience</Link>
            <Link href="https://2wenzy.vercel.app">Music (2wenzy)</Link>
            <Link href="https://desihippe.vercel.app">desihippe</Link>
          </nav>
        </div>
      </header>
      <section aria-labelledby="work-heading">
        <h2 id="work-heading">Public work</h2>
        <WorkList entries={publicWork} />
      </section>
    </div>
  );
}
