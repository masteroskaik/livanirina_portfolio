import { experience } from "@/data/experience";
import { CertCard } from "./CertCard";
import { ProjectLink, StackList } from "./ProjectParts";
import { RichText } from "./RichText";
import { SectionHead } from "./SectionHead";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead kicker={experience.kicker} title={experience.title} sub={experience.sub} />
        <div className="timeline">
          {experience.entries.map((xp) => (
            <article className="xp reveal" key={xp.company}>
              <div className="xp-meta">
                <span className="xp-date">{xp.date}</span>
                <span className="xp-place">
                  <i className="fa-solid fa-location-dot" aria-hidden="true" /> {xp.place}
                </span>
              </div>
              <div className="xp-body">
                <div className="xp-copy">
                  <span className="project-tag">{xp.tag}</span>
                  <h3>{xp.company}</h3>
                  <p className="project-lead">
                    <RichText text={xp.lead} />
                  </p>
                  <ul className="project-points">
                    {xp.points.map((p) => (
                      <li key={p}>
                        <RichText text={p} />
                      </li>
                    ))}
                  </ul>
                  <StackList items={xp.stack} />
                  <ProjectLink link={xp.link} />
                </div>
                <div className="xp-cert">
                  <CertCard
                    items={[{ ...xp.certificate, portrait: true }]}
                    index={0}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
