export type Certification = {
  src: string;
  alt: string;
  caption: string;
  title: string;
  issuer: string;
  portrait?: boolean;
};

export const certifications = {
  kicker: "// certifications",
  title: "Formation continue et certifications",
  sub: "En complément du Master 1 IA, des certifications ciblées en développement, cybersécurité et machine learning.",
  verify: {
    href: "https://freecodecamp.org/certification/fcc-d41b739b-c031-4200-9f4d-cbe73b74822b/python-v9",
    label: "Vérifier le certificat freeCodeCamp en ligne",
  },
  items: [
    {
      src: "/assets/img/cert-freecodecamp.jpg",
      alt: "Certificat Python — freeCodeCamp",
      caption: "Python — freeCodeCamp, 10 février 2026 (≈ 300 heures)",
      title: "Python — Developer Certification",
      issuer: "freeCodeCamp — février 2026 · ≈ 300 h",
    },
    {
      src: "/assets/img/cert-fullstack.jpg",
      alt: "Certificat Full Stack Open — University of Helsinki",
      caption: "Développement Fullstack JavaScript — Full Stack Open, University of Helsinki",
      title: "Développement Fullstack JavaScript",
      issuer: "Full Stack Open — Univ. of Helsinki",
    },
    {
      src: "/assets/img/cert-orange-cybersecurite.jpg",
      alt: "Attestation de participation à la formation Cybersécurité — Orange Digital Center",
      caption: "Cybersécurité — Orange Digital Center, 6 au 8 octobre 2026",
      title: "Cybersécurité — formation",
      issuer: "Orange Digital Center — octobre 2026",
      portrait: true,
    },
    {
      src: "/assets/img/cert-cybersecurity.jpg",
      alt: "Attestation de suivi Cybersécurité — SecNumacadémie ANSSI",
      caption: "Cybersécurité — SecNumacadémie (ANSSI), 4 février 2026",
      title: "Cybersécurité",
      issuer: "SecNumacadémie (ANSSI) — février 2026",
    },
    {
      src: "/assets/img/cert-python-kaggle.jpg",
      alt: "Certificat Python — Kaggle Learn",
      caption: "Python — Kaggle Learn, 30 janvier 2026",
      title: "Python",
      issuer: "Kaggle Learn — janvier 2026",
    },
    {
      src: "/assets/img/cert-ml-explainability.jpg",
      alt: "Certificat Machine Learning Explainability — Kaggle Learn",
      caption: "Machine Learning Explainability — Kaggle Learn, 8 septembre 2026",
      title: "Machine Learning Explainability",
      issuer: "Kaggle Learn — septembre 2026",
    },
  ] satisfies Certification[],
};
