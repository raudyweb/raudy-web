import { useEffect, useRef, useState } from "react";
import Star from "./Star";
import CaseStudy from "./CaseStudy";
import { wa, useContent } from "../data";
import { useMedia } from "../motion";

/**
 * El gran momento de la web: al bajar, la ventana se queda fija y recorre
 * cada web de arriba abajo; al terminar una, pasa a la siguiente.
 * En móvil o con "reducir movimiento" se muestran las tarjetas normales.
 */
export default function Works() {
  const { cases } = useContent();
  const pinned = useMedia("(min-width: 960px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
  // Si en esta pantalla el bloque fijo no cabe entero, se muestran las tarjetas.
  const [tooTall, setTooTall] = useState(false);
  useEffect(() => {
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(() => setTooTall(false), 250);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  if (!pinned || tooTall) {
    return (
      <div className="mx-auto max-w-wrap px-6">
        {cases.map((c, i) => (
          <CaseStudy key={c.n} c={c} flip={i % 2 === 1} />
        ))}
      </div>
    );
  }
  return <PinnedWorks onTooTall={() => setTooTall(true)} />;
}

const FRAME = 790 / 1265; // alto / ancho de la ventana
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function PinnedWorks({ onTooTall }: { onTooTall: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const pages = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { t, cases: CASES } = useContent();
  const n = CASES.length;

  // Comprueba que todo el bloque (textos, ventana y botones) cabe en la pantalla
  useEffect(() => {
    const g = grid.current;
    if (g && g.offsetHeight > window.innerHeight - 40) onTooTall();
  }, [onTooTall]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = Math.max(r.height - window.innerHeight, 1);
      const p = clamp(-r.top / total);
      const x = Math.min(p * n, n - 0.0001);
      const idx = Math.floor(x);
      // dentro de cada web: un momento quieta arriba, recorrido, un momento quieta abajo
      const k = clamp((x - idx - 0.1) / 0.72);
      pages.current.forEach((pg, i) => pg?.style.setProperty("--k", String(i < idx ? 1 : i > idx ? 0 : k)));
      el.style.setProperty("--p", p.toFixed(4));
      setActive(idx);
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
  }, [n]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * i) / n + 2, behavior: "smooth" });
  };

  const c = CASES[active];
  return (
    <div ref={track} className="works-track" style={{ height: `${n * 80 + 100}vh` }}>
      <div className="works-sticky">
        <div ref={grid} className="works-grid mx-auto max-w-wrap px-6">
          <div className="works-side">
            <nav className="works-names" aria-label={t.ui.worksNav}>
              {CASES.map((w, i) => (
                <button key={w.n} type="button" className={i === active ? "is-active" : ""} aria-current={i === active || undefined} onClick={() => goTo(i)}>
                  {w.name}
                </button>
              ))}
            </nav>
            <div className="works-texts">
              {CASES.map((w, i) => (
                <article key={w.n} className={`works-text ${i === active ? "is-active" : ""}`} aria-hidden={i !== active}>
                  <p className="text-[17px] text-white/60">{w.kind}</p>
                  <h3 className="mt-2 text-[clamp(36px,3.8vw,54px)] font-extrabold leading-[1] tracking-[-0.04em]">
                    {w.name} {w.badge ? <span className="badge">{w.badge}</span> : null}
                  </h3>
                  <p className="mb-5 mt-4 text-[18px] text-white/80">{w.what}</p>
                  <ul className="points">
                    {w.points.map((pt) => (
                      <li key={pt}>
                        <Star className="h-3 w-3 shrink-0 translate-y-[7px]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a className="btn btn-sm btn-light" href={wa(w.ask)} tabIndex={i === active ? 0 : -1}>{t.ui.want}</a>
                    <a className="go" href={w.url} target="_blank" rel="noopener" tabIndex={i === active ? 0 : -1}>
                      {w.linkText}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="works-stage">
            <div className="win">
              <div className="bar"><i /><i /><i /><span>{c.domain}</span></div>
              <div className="works-screen" style={{ aspectRatio: "1265 / 790" }}>
                {CASES.map((w, i) => (
                  <div
                    key={w.n}
                    ref={(el) => { pages.current[i] = el; }}
                    className={`works-page ${i === active ? "is-active" : ""}`}
                    style={{ ["--shift" as string]: ((1 - FRAME * (640 / w.fullH)) * 100).toFixed(3) }}
                  >
                    <img src={w.full} alt={i === active ? t.ui.shotAlt(w.name) : ""} width={640} height={w.fullH} loading={i === 0 ? "eager" : "lazy"} />
                  </div>
                ))}
              </div>
            </div>
            <div className="phone works-phone">
              {CASES.map((w, i) => (
                <img key={w.n} src={w.mobile} alt="" className={i === active ? "is-active" : ""} width={488} height={w.mobileH} loading="lazy" />
              ))}
            </div>
            <div className="works-progress" aria-hidden="true"><span /></div>
            <p className="works-hint"><Star className="h-2.5 w-2.5" />{t.ui.worksHint}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
