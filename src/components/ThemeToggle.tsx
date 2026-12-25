"use client";

const META = { light: "#EEF1F2", dark: "#0B1317" } as const;

/** Bascule clair / nuit. Les deux icônes sont dans le HTML : le CSS affiche la bonne (pas de décalage au chargement). */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META[next]);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* stockage indisponible (navigation privée) : le choix vaut pour cette visite */
    }
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Basculer entre le mode clair et le mode nuit" title="Mode clair / nuit">
      <i className="fa-solid fa-moon theme-icon-moon" aria-hidden="true" />
      <i className="fa-solid fa-sun theme-icon-sun" aria-hidden="true" />
    </button>
  );
}
