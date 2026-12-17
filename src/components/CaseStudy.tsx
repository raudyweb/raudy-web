import { useState } from "react";
import Star from "./Star";
import { wa, type Case } from "../data";
import { useScrollProgress } from "../motion";

export default function CaseStudy({ c, flip }: { c: Case; flip: boolean }) {
  const shots = useScrollProgress<HTMLDivElement>("enter");
  // En móvil no hay ratón: un toque recorre la web y otro la devuelve arriba
  const [playing, setPlaying] = useState(false);
  return (
    <article className={`case ${c.dark ? "case-dark" : "case-light"} ${flip ? "flip" : ""}`}>
      <div className="case-text" data-reveal>
        <p className="meta">{c.kind}</p>
        <h3 className="text-[clamp(36px,4.4vw,58px)] font-extrabold leading-[1] tracking-[-0.04em]">
          {c.name} {c.badge ? <span className="badge">{c.badge}</span> : null}
        </h3>
        <p className="mb-6 mt-4 text-[19px] opacity-85">{c.what}</p>
        <ul className="points">
          {c.points.map((p) => (
            <li key={p}>
              <Star className="h-3 w-3 shrink-0 translate-y-[7px]" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="btn btn-sm btn-light" href={wa(c.ask)}>Quiero una así</a>
          <a className="go" href={c.url} target="_blank" rel="noopener">{c.linkText}</a>
        </div>
        <p className="hint">
          <Star className="h-2.5 w-2.5" />
          <span className="mouse">Pasa el ratón por la captura para recorrer la web</span>
          <span className="touch">Toca la captura para recorrer la web</span>
        </p>
      </div>
      <div ref={shots} className="shots">
        <div className={`win ${playing ? "is-playing" : ""}`}>
          <div className="bar"><i /><i /><i /><span>{c.domain}</span></div>
          <div
            className="screen"
            role="button"
            aria-pressed={playing}
            aria-label={`Recorrer la web de ${c.name}`}
            tabIndex={0}
            onClick={() => setPlaying((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setPlaying((v) => !v);
              }
            }}
            style={{ backgroundImage: `url(${c.full})`, ["--dur" as string]: c.dur }}
          />
        </div>
        <div className="phone"><img src={c.mobile} alt={`Web de ${c.name} en el móvil`} width={488} height={c.mobileH} loading="lazy" /></div>
      </div>
    </article>
  );
}
