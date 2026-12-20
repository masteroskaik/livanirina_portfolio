import { contact } from "@/data/misc";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";

export function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <p className="kicker">{contact.kicker}</p>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>

          <ul className="contact-list">
            <li>
              <a href={`mailto:${site.email}`} className="contact-item">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
              <CopyButton value={site.email} />
            </li>
            <li>
              <a href={site.phoneHref} className="contact-item">
                <i className="fa-solid fa-phone" aria-hidden="true" />
                <span>{site.phoneLabel}</span>
              </a>
            </li>
            <li>
              <span className="contact-item">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <span>{site.location}</span>
              </span>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="contact-item">
                <i className="fa-brands fa-github" aria-hidden="true" />
                <span>{site.githubLabel}</span>
                <i className="fa-solid fa-arrow-up-right-from-square contact-ext" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
