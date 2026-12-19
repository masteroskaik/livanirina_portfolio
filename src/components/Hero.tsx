import { heroStats, site } from "@/data/site";
import { HeroGrid } from "./HeroGrid";
import { HeroRole } from "./HeroRole";
import { HeroTerminal } from "./HeroTerminal";
import { StatCounter } from "./StatCounter";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <HeroGrid />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Disponible · alternance, stage et missions
          </p>
          <h1 className="hero-title">
            <span className="hero-hello">Bonjour, je suis</span>
            <span className="hero-name">
              Razafimahatratra
              <br />
              Livanirina Bernardin
            </span>
          </h1>
          <HeroRole />

          <p className="hero-bio">
            Développeur fullstack web et mobile, orienté DevOps, intelligence artificielle et
            cybersécurité. Je conçois des applications avec Laravel, FastAPI, React, Next.js et Flutter, je les
            conteneurise avec Docker, je les livre via des pipelines CI/CD et j’y intègre des LLM
            et des architectures RAG — du cahier des charges jusqu’au déploiement.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Voir mes projets</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
            <a href={site.cv} download className="btn btn-outline">
              <i className="fa-solid fa-download" aria-hidden="true" />
              <span>Télécharger le CV</span>
            </a>
          </div>

          <dl className="hero-stats">
            {heroStats.map((s) => (
              <div className="stat" key={s.label}>
                <StatCounter value={s.value} suffix={s.suffix} />
                <dd className="stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual">
          <HeroTerminal />
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Défiler vers le bas">
        <span />
      </a>
    </section>
  );
}
