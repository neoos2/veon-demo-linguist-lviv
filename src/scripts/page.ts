// Page behaviour: header state, phone menu, rotating translation line, English tabs, phone action bar.
// Content is complete in HTML; every effect is an enhancement and respects prefers-reduced-motion.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header turns ink after the first scroll.
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Phone menu.
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
if (menu && openBtn && closeBtn) {
  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    openBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.style.overflow = open ? "hidden" : "";
    (open ? closeBtn : openBtn).focus();
  };
  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => { menu.hidden = true; openBtn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setOpen(false); });
}

// Rotating translation line under the H1 (static English with reduced motion).
const gloss = document.querySelector<HTMLElement>("[data-gloss]");
if (gloss && !reduce) {
  const items = Array.from(gloss.querySelectorAll<HTMLElement>(".hero__gloss-item"));
  const pause = gloss.querySelector<HTMLButtonElement>("[data-gloss-pause]");
  let i = 0;
  let timer = 0;
  const show = (n: number) => {
    items.forEach((el, k) => {
      el.classList.toggle("is-active", k === n);
      if (k === n) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
    });
  };
  const start = () => { timer = window.setInterval(() => { i = (i + 1) % items.length; show(i); }, 4100); };
  const stop = () => window.clearInterval(timer);
  if (items.length > 1 && pause) {
    pause.hidden = false;
    pause.addEventListener("click", () => {
      const paused = pause.getAttribute("aria-pressed") === "true";
      pause.setAttribute("aria-pressed", String(!paused));
      pause.querySelector(".visually-hidden")!.textContent = paused ? "Зупинити зміну мов" : "Продовжити зміну мов";
      if (paused) start(); else stop();
    });
    const begin = () => window.setTimeout(start, 1200);
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
  }
}

// English audience tabs (all content stays in the DOM).
const tablist = document.querySelector<HTMLElement>("[role='tablist']");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const select = (t: HTMLButtonElement, focus = false) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(x.getAttribute("aria-controls") || "");
      panel?.classList.toggle("is-active", on);
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, k) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key in keys) { e.preventDefault(); select(tabs[(k + keys[e.key] + tabs.length) % tabs.length], true); }
      if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); }
      if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
}

// Phone action bar appears once the first screen has scrolled away.
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-visible", !e.isIntersecting), { threshold: 0 }).observe(hero);
}
