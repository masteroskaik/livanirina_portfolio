import type { CSSProperties } from "react";
import { flagship as p } from "@/data/projects";
import { cx } from "@/lib/cx";
import { ProjectViewer } from "./ProjectViewer";
import { StackList } from "./ProjectParts";
import { RichText } from "./RichText";

export function FlagshipProject() {
  return (
    <article className="project flagship reveal" id={p.id}>
      <div className="container">
        <div className="flag-head">
          <div className="flag-copy">
            <span className="project-tag">{p.tag}</span>
            <h3>{p.name}</h3>
            <p className="project-lead">
              <RichText text={p.lead} />
            </p>
            {p.actions.length > 0 && (
            <div className="flag-actions">
              {p.actions.map((a) => (
                <a
                  key={a.href}
                  className={cx("btn btn-sm", a.primary ? "btn-primary" : "btn-outline")}
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={a.icon} aria-hidden="true" />
                  <span>{a.label}</span>
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ))}
            </div>
            )}
          </div>

          <dl className="flag-metrics">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.value}</dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ProjectViewer />

        <div className="pipeline-wrap">
          <h4 className="sub-title">
            <span>//</span> architecture du pipeline
          </h4>
          <ol
            className="pipeline"
            style={{ "--cols": p.pipeline.length } as CSSProperties}
          >
            {p.pipeline.map((n, i) => (
              <li className="pipe-node" key={n.title}>
                <span className="pipe-step">{String(i + 1).padStart(2, "0")}</span>
                <strong>{n.title}</strong>
                <span>{n.detail}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flag-cols">
          <div>
            <h4 className="sub-title">
              <span>//</span> fonctionnalités
            </h4>
            <ul className="project-points">
              {p.features.map((f) => (
                <li key={f}>
                  <RichText text={f} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="sub-title">
              <span>//</span> {p.principlesTitle}
            </h4>
            <ul className="challenge-list">
              {p.principles.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <StackList items={p.stack} center />
      </div>
    </article>
  );
}
