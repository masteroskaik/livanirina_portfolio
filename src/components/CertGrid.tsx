import { certifications } from "@/data/certifications";
import { CertCard } from "./CertCard";

export function CertGrid() {
  return (
    <div className="cert-grid">
      {certifications.items.map((_, i) => (
        <CertCard key={i} items={certifications.items} index={i} reveal />
      ))}
    </div>
  );
}
