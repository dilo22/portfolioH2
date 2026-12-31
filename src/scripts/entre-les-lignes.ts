/**
 * ما بين السطور — comportements de la page de lecture.
 * - trois modes de lecture (arabe, français, bilingue), mémorisés, sans perdre la
 *   strophe que l'on était en train de lire ;
 * - lecture immersive (Échap pour sortir) ;
 * - déclencheurs des mises en scène, tous neutralisés quand le mouvement est réduit.
 */
type Mode = "ar" | "fr" | "bi";
const CLE = "ell-mode";

export function initLecture() {
  const html = document.documentElement;
  const lecture = document.querySelector<HTMLElement>("[data-lecture]");
  const outils = document.querySelector<HTMLElement>("[data-outils]");
  if (!lecture || !outils) return;
  const reduit = () => html.dataset.mouvement === "reduit";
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

  /* ── Strophes vues : chaque mise en scène s'appuie sur la classe « vue » ── */
  const seuil = lecture.dataset.mise === "scenario" ? 0.45 : 0.35;
  const io = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add("vue"); io.unobserve(e.target); }
  }, { threshold: seuil, rootMargin: "0px 0px -8% 0px" });
  strophes.forEach((s) => io.observe(s));

  /* 02 · les passants ne traversent que lorsque la fenêtre est à l'écran */
  if (lecture.dataset.mise === "fenetre") {
    new IntersectionObserver(([e]) => lecture.classList.toggle("en-vue", e.isIntersecting)).observe(lecture);
  }

  /* 04 · la température de la strophe lue règle l'écart entre les deux langues */
  if (lecture.dataset.mise === "tension") {
    const temp = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) lecture.dataset.temp = (e.target as HTMLElement).dataset.temp ?? "";
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    strophes.forEach((s) => temp.observe(s));
  }

  /* 06 · le papier s'éclaircit, la ligne d'encre suit la mer */
  if (lecture.dataset.mise === "matin") {
    const mers = strophes.filter((s) => s.classList.contains("mer"));
    let prevu = false;
    const maj = () => {
      prevu = false;
      if (reduit()) { lecture.style.setProperty("--aube", "1"); mers.forEach((m) => m.style.setProperty("--trace", "0")); return; }
      const r = lecture.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / (r.height - innerHeight * 0.3)));
      lecture.style.setProperty("--aube", p.toFixed(3));
      for (const m of mers) {
        const b = m.getBoundingClientRect();
        const q = Math.min(1, Math.max(0, (innerHeight * 0.85 - b.top) / (b.height + innerHeight * 0.35)));
        m.style.setProperty("--trace", (1 - q).toFixed(3));
      }
    };
    const planifier = () => { if (!prevu) { prevu = true; requestAnimationFrame(maj); } };
    addEventListener("scroll", planifier, { passive: true });
    addEventListener("resize", planifier);
    addEventListener("h2:mouvement", planifier);
    maj();
  }
}
