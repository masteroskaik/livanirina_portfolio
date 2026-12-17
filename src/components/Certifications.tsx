import { certifications } from "@/data/certifications";
import { CertGrid } from "./CertGrid";
import { SectionHead } from "./SectionHead";

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHead
          kicker={certifications.kicker}
          title={certifications.title}
          sub={certifications.sub}
        />
        <CertGrid />
        <p className="cert-verify reveal">
          <i className="fa-brands fa-free-code-camp" aria-hidden="true" />
          <a href={certifications.verify.href} target="_blank" rel="noopener noreferrer">
            {certifications.verify.label}{" "}
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
