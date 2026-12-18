"use client";

import { useToast } from "./Toast";

export function CopyButton({ value }: { value: string }) {
  const toast = useToast();
  return (
    <button
      className="copy-btn"
      aria-label="Copier l’adresse e-mail"
      title="Copier"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          toast("Adresse e-mail copiée");
        } catch {
          toast(`Impossible de copier — ${value}`);
        }
      }}
    >
      <i className="fa-regular fa-copy" aria-hidden="true" />
    </button>
  );
}
