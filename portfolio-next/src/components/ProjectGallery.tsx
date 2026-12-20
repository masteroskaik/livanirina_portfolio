"use client";

import Image from "next/image";
import type { Shot } from "@/data/types";
import { cx } from "@/lib/cx";
import { useLightbox } from "./Lightbox";

type Props = { shots: Shot[]; wide?: boolean; landscape?: boolean };

export function ProjectGallery({ shots, wide, landscape }: Props) {
  const open = useLightbox();
  return (
    <div
      className={cx(
        "project-gallery",
        wide && "project-gallery-wide",
        landscape && "project-gallery-landscape",
      )}
    >
      {shots.map((shot, i) => (
        <button
          key={shot.src}
          className="gallery-shot"
          onClick={() => open(shots, i)}
          aria-label={`Agrandir : ${shot.caption}`}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            quality={92}
            sizes={landscape ? "(max-width: 860px) 100vw, 640px" : "(max-width: 860px) 66vw, 400px"}
          />
        </button>
      ))}
    </div>
  );
}
