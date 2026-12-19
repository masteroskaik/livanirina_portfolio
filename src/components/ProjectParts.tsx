import type { ExternalLink, SchemaCard as SchemaCardData } from "@/data/types";
import { cx } from "@/lib/cx";

export function StackList({ items, center }: { items: string[]; center?: boolean }) {
  return (
    <ul className={cx("project-stack", center && "project-stack-center")}>
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

export function ProjectLink({ link }: { link?: ExternalLink }) {
  if (!link) return null;
  return (
    <a className="project-link" href={link.href} target="_blank" rel="noopener noreferrer">
      <i className={link.icon} aria-hidden="true" />
      <span>{link.label}</span>
      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}

export function SchemaCard({ schema }: { schema: SchemaCardData }) {
  const pairs = schema.head.length === 2;
  const rowClass = cx("schema-row", pairs && "schema-row-2");
  return (
    <div className="project-schema">
      <div className="schema-card">
        <div className="schema-head">
          <i className={schema.icon} aria-hidden="true" />
          <span>{schema.title}</span>
        </div>
        <div className="schema-body">
          <div className={cx(rowClass, "schema-row-head")}>
            {schema.head.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          {schema.rows.map((row) => (
            <div className={rowClass} key={row.join("|")}>
              {row.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          ))}
          {schema.dimRow && (
            <div className={cx(rowClass, "schema-row-dim")}>
              {schema.dimRow.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          )}
        </div>
        <div className="schema-foot">
          <span>
            <i className={schema.footIcon} aria-hidden="true" /> {schema.foot}
          </span>
        </div>
      </div>
    </div>
  );
}
