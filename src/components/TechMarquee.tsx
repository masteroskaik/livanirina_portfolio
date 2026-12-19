const ITEMS = ["Laravel", "FastAPI", "Next.js", "React", "Flutter", "Docker", "GitHub Actions", "PostgreSQL", "LangChain", "RAG", "Cyber Threat Intelligence", "MITRE ATT&CK", "STIX / TAXII", "Firebase", "ESP32"];

export function TechMarquee() {
  const row = ITEMS.map((t) => <span key={t}>{t}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
