import { highlights } from "@/data/misc";
import { SectionHead } from "./SectionHead";

export function Highlights() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <SectionHead kicker={highlights.kicker} title={highlights.title} />
        <div className="highlights-grid">
          {highlights.items.map((h) => (
            <div className="highlight-card reveal" key={h.title}>
              <i className={h.icon} aria-hidden="true" />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
