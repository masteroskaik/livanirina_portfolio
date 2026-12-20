import Image from "next/image";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { RichText } from "./RichText";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-media reveal">
          <div className="about-photo-frame">
            <Image
              src="/assets/img/profile.jpg"
              alt={`Portrait de ${site.name}`}
              fill
              sizes="(max-width: 1080px) 380px, 400px"
            />
          </div>
          <div className="about-badge">
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            <span>{about.badge}</span>
          </div>
        </div>

        <div className="about-copy reveal">
          <p className="kicker">{about.kicker}</p>
          <h2 id="about-title">{about.title}</h2>
          <p className="about-lead">
            <RichText text={about.lead} />
          </p>
          {about.paragraphs.map((p) => (
            <p key={p}>
              <RichText text={p} />
            </p>
          ))}

          <dl className="about-facts">
            {about.facts.map((f) => (
              <div className="fact" key={f.label}>
                <i className={f.icon} aria-hidden="true" />
                <div>
                  <dt className="fact-label">{f.label}</dt>
                  <dd className="fact-value">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="about-hobbies">
            <span className="hobbies-label">{about.watch.label}</span>
            <ul className="hobbies-list">
              {about.watch.items.map((it) => (
                <li key={it.text}>
                  <i className={it.icon} aria-hidden="true" />
                  {it.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <ol className="about-pillars">
          {about.pillars.map((p, i) => (
            <li className="pillar reveal" key={p.title}>
              <div className="pillar-top">
                <span className="skill-icon">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <span className="pillar-step">0{i + 1}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
