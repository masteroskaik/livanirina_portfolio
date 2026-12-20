import { languages } from "@/data/misc";
import { cx } from "@/lib/cx";

export function Languages() {
  return (
    <section id="languages" className="section section-alt">
      <div className="container languages-grid">
        <div className="reveal">
          <p className="kicker">{languages.kicker}</p>
          <h2>{languages.title}</h2>
          <p className="section-sub">{languages.sub}</p>
        </div>
        <ul className="lang-list reveal">
          {languages.items.map((l) => (
            <li className="lang-row" key={l.name}>
              <div className="lang-name">
                <span>{l.name}</span>
                <span className="lang-level">{l.level}</span>
              </div>
              <div className="lang-dots" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <i key={i} className={cx(i < l.score && "on")} />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
