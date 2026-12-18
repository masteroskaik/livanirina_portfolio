import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">{site.initials}</span>
          <span className="brand-dot">.</span>
          <span className="footer-name">{site.name}</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} — {site.role} · Fondateur de {site.studio}
        </p>
        <div className="footer-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github" aria-hidden="true" />
          </a>
          <a href={`mailto:${site.email}`} aria-label="E-mail">
            <i className="fa-solid fa-envelope" aria-hidden="true" />
          </a>
          <a href={site.phoneHref} aria-label="Téléphone">
            <i className="fa-solid fa-phone" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
