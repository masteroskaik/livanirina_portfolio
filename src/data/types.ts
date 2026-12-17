export type Shot = {
  src: string;
  alt: string;
  caption: string;
};

export type ExternalLink = {
  href: string;
  label: string;
  icon: string;
};

export type Project = {
  id: string;
  tag: string;
  name: string;
  lead: string;
  points: string[];
  stack: string[];
  link?: ExternalLink;
  media: { kind: "gallery"; wide?: boolean; landscape?: boolean; shots: Shot[] };
};

export type SkillGroup = {
  title: string;
  icon: string;
  items: { label: string; note?: string }[];
};
