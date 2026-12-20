"use client";

import Image from "next/image";
import { cx } from "@/lib/cx";
import { useLightbox } from "./Lightbox";

export type CertCardItem = {
  src: string;
  alt: string;
  caption: string;
  title: string;
  issuer: string;
  portrait?: boolean;
};

type Props = { items: CertCardItem[]; index: number; reveal?: boolean };

/** Carte de certificat ; un clic ouvre la galerie `items` à l'index donné. */
export function CertCard({ items, index, reveal }: Props) {
  const open = useLightbox();
  const item = items[index];
  return (
    <button
      className={cx("cert-card", reveal && "reveal")}
      onClick={() => open(items, index)}
      aria-label={`Agrandir : ${item.caption}`}
    >
      <span className={cx("cert-thumb", item.portrait && "cert-thumb-portrait")}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px"
        />
      </span>
      <span className="cert-info">
        <span className="cert-title">{item.title}</span>
        <span className="cert-issuer">{item.issuer}</span>
      </span>
    </button>
  );
}
