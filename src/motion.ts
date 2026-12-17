import { useEffect, useRef, useState } from "react";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Muestra los bloques con data-reveal cuando entran en pantalla (mismo sistema que Restart). */
export function useReveal(key?: unknown) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    const show = (el: HTMLElement) => el.classList.add("is-visible");
    if (typeof IntersectionObserver === "undefined" || reducedMotion()) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            show(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/**
 * Escribe en el elemento la variable CSS --p (0 a 1): cuánto se ha recorrido
 * el elemento mientras pasa por la pantalla. Todo lo demás se hace en CSS con
 * transform y opacity, sin re-renderizar React.
 */
export function useScrollProgress<T extends HTMLElement>(mode: "through" | "enter" | "leave" = "through") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      el.style.setProperty("--p", mode === "leave" ? "0" : "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "leave") p = -r.top / Math.max(r.height, 1); // 0 arriba del todo, 1 cuando ha salido
      else if (mode === "enter") p = (vh - r.top) / Math.max(vh * 0.85, 1);
      else p = (vh * 0.7 - r.top) / Math.max(r.height, 1);
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);
  return ref;
}

/** true mientras se cumpla la media query (se actualiza al girar o redimensionar). */
export function useMedia(query: string) {
  const [ok, setOk] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setOk(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return ok;
}
