import { projects, projectsSection } from "@/data/projects";
import { cx } from "@/lib/cx";
import { FlagshipProject } from "./FlagshipProject";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLink, SchemaCard, StackList } from "./ProjectParts";
import { RichText } from "./RichText";
import { SectionHead } from "./SectionHead";

export function Projects() {
  return (
    <section id="projects" className="section section-alt projects-section">
      <div className="container">
        <SectionHead {...projectsSection} />
      </div>

      <FlagshipProject />

      {projects.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          className={cx("project reveal", i % 2 === 0 && "project-reverse")}
        >
          <div className="container project-grid">
            <div className="project-copy">
              <span className="project-tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p className="project-lead">
                <RichText text={p.lead} />
              </p>
              <ul className="project-points">
                {p.points.map((pt) => (
                  <li key={pt}>
                    <RichText text={pt} />
                  </li>
                ))}
              </ul>
              <StackList items={p.stack} />
              <ProjectLink link={p.link} />
            </div>

            {p.media.kind === "gallery" ? (
              <ProjectGallery
                shots={p.media.shots}
                wide={p.media.wide}
                landscape={p.media.landscape}
              />
            ) : (
              <SchemaCard schema={p.media.schema} />
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
