/**
 * ما بين السطور — comportements de la page de lecture.
 * - trois modes de lecture (arabe, français, bilingue), mémorisés, sans perdre la
 *   strophe que l'on était en train de lire ;
 * - lecture immersive (Échap pour sortir).
 * Aucun effet ne dépend du défilement : le texte reste immobile.
 */
type Mode = "ar" | "fr" | "bi";
const CLE = "ell-mode";

export function initLecture() {
  const html = document.documentElement;
  const lecture = document.querySelector<HTMLElement>("[data-lecture]");
  const outils = document.querySelector<HTMLElement>("[data-outils]");
  if (!lecture || !outils) return;
  const mobile = matchMedia("(max-width: 760px)");
  const strophes = [...lecture.querySelectorAll<HTMLElement>("[data-strophe]")];
  const boutons = [...outils.querySelectorAll<HTMLButtonElement>("[data-mode-btn]")];
  outils.hidden = false;

  /* ── Modes de lecture ── */
  const memo = (): Mode | null => {
    try { const m = localStorage.getItem(CLE); return m === "ar" || m === "fr" || m === "bi" ? m : null; } catch { return null; }
  };
  const haut = () => (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0) + outils.offsetHeight;
  // La strophe en cours de lecture : la première dont le bas dépasse la barre d'outils
  const enCours = () => strophes.find((s) => s.getBoundingClientRect().bottom > haut() + 8);
  const appliquer = (m: Mode, garder: boolean) => {
    const repere = garder ? enCours() : undefined;
    const avant = repere?.getBoundingClientRect().top ?? 0;
    lecture.dataset.mode = m;
    boutons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modeBtn === m)));
    if (repere) window.scrollBy({ top: repere.getBoundingClientRect().top - avant, behavior: "instant" as ScrollBehavior });
  };
  appliquer(memo() ?? (mobile.matches ? "ar" : "bi"), false);
  boutons.forEach((b) => b.addEventListener("click", () => {
    const m = b.dataset.modeBtn as Mode;
    appliquer(m, true);
    try { localStorage.setItem(CLE, m); } catch { /* lecture privée */ }
  }));

  /* ── Lecture immersive ── */
  const btnImm = outils.querySelector<HTMLButtonElement>("[data-immersif]");
  const quitter = document.querySelector<HTMLButtonElement>("[data-quitter]");
  const immersif = (on: boolean) => {
    const repere = enCours();
    const avant = repere?.getBoundingClientRect().top ?? 0;
    html.classList.toggle("ell-immersif", on);
    btnImm?.setAttribute("aria-pressed", String(on));
    if (quitter) quitter.hidden = !on;
    if (repere) window.scrollBy({ top: repere.getBoundingClientRect().top - avant, behavior: "instant" as ScrollBehavior });
    (on ? quitter : btnImm)?.focus({ preventScroll: true });
  };
  btnImm?.addEventListener("click", () => immersif(!html.classList.contains("ell-immersif")));
  quitter?.addEventListener("click", () => immersif(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && html.classList.contains("ell-immersif")) immersif(false); });
}
