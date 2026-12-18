import Link from "next/link";
import type { GetStaticProps } from "next";
import { WorkList } from "components/WorkArchive";
import { directory, getDiscipline, type WorkGuide } from "data/disciplines";
import { roleId } from "data/profile";

export function getStaticPaths() {
  return { paths: directory.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { guide: getDiscipline(params!.slug as string) },
});

export default function DisciplinePage({ guide }: { guide: WorkGuide }) {
  return (
    <article className="evidence-page work-guide">
      <div className="evidence-article">
        <header className="evidence-header">
          <p className="evidence-kicker"><Link href="/about">Pulkit Kumar</Link> / <Link href="/work#areas">Engineering and research</Link></p>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
          <ul className="evidence-links">
            <li><a href="#projects">Projects and sources</a></li>
            <li><Link href="/resume">Résumé</Link></li>
            <li><Link href="/contact">Contact and availability</Link></li>
          </ul>
        </header>
        <section className="evidence-prose">
          <h2>{guide.question}</h2>
          <p>{guide.answer}</p>
          <p>{guide.review}</p>
          {guide.reading.map(([slug, title]) => <p key={slug}><Link href={"/blog/" + slug}>{title}</Link></p>)}
        </section>
      </div>
      <section id="projects" className="evidence-section">
        <h2>Projects and sources</h2>
        <WorkList entries={guide.projects} />
      </section>
      {guide.roles.length > 0 && <section className="evidence-section">
        <h2>Related experience</h2>
        <ul className="evidence-links">
          {guide.roles.map(({ org, title }) => <li key={org}><Link prefetch={false} href={"/resume#" + roleId(org)}>{title} at {org}</Link></li>)}
        </ul>
      </section>}
      <footer className="evidence-prose evidence-section">
        <p>I’m Pulkit Kumar. I graduate from Manipal Institute of Technology in July 2027. I’m looking for engineering roles in India or remote from India, and paid research positions starting between July and September 2027. <Link href="/contact">Get in touch</Link>.</p>
      </footer>
    </article>
  );
}
