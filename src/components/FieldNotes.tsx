import type { IconType } from "react-icons";

export function ExpertiseCard({ title, description, icon: Symbol }: { title: string; description: string; icon: IconType; delay?: number }) {
  return <article className="focus-note"><h3><Symbol aria-hidden="true" /><span>{title}</span></h3><p>{description}</p></article>;
}

export function SkillCategory({ title, skills }: { title: string; skills: { icon: IconType; name: string }[]; icon?: IconType; delay?: number }) {
  return <section className="skill-line">
    <h3>{title}</h3>
    <ul>{skills.map(({ icon: Symbol, name }) => <li key={name}><Symbol aria-hidden="true" />{name}</li>)}</ul>
  </section>;
}
