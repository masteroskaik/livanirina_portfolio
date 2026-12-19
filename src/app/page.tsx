import { Spotlight } from "@/components/Spotlight";
import { TechMarquee } from "@/components/TechMarquee";
import { Assistant } from "@/components/Assistant";
import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Languages } from "@/components/Languages";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Projects } from "@/components/Projects";
import { RevealObserver } from "@/components/RevealObserver";
import { Skills } from "@/components/Skills";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  email: `mailto:${site.email}`,
  image: `${siteUrl}/assets/img/profile.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Fianarantsoa", addressCountry: "MG" },
  sameAs: [site.github],
  worksFor: { "@type": "Organization", name: site.studio },
  alumniOf: "ENI — Université de Fianarantsoa",
};

export default function Home() {
  return (
    <>
      <Preloader />
      <a className="skip-link" href="#main">
        Aller au contenu
      </a>
      <Navbar />
      <main id="main">
        <Hero />
      <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Languages />
        <Highlights />
        <Contact />
      </main>
      <Footer />
      <Assistant />
      <Spotlight />
      <BackToTop />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
