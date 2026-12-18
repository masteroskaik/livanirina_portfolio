import type { ExternalLink } from "@/data/types";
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
