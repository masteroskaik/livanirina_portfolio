import { skillGroups, skillsSection } from "@/data/skills";
import { SectionHead } from "./SectionHead";

export function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHead {...skillsSection} />
        <div className="skills-grid">
          {skillGroups.map((g) => (
            <div className="skill-card reveal" key={g.title}>
              <div className="skill-icon">
                <i className={g.icon} aria-hidden="true" />
              </div>
              <h3>{g.title}</h3>
              <ul className="skill-tags">
                {g.items.map((it) => (
                  <li key={it.label}>
                    {it.label}
                    {it.note && <span className="tag-note">{it.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
