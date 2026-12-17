import Star from "./Star";
import { useContent } from "../data";

export default function Hero() {
  const { t, whatsapp } = useContent();
  const h = t.hero;
  return (
    <section className="hero">
      <div className="mx-auto max-w-wrap px-6 pt-14 md:pt-20">
        <h1 aria-label={h.label} className="hero-title text-[clamp(52px,10vw,132px)] font-extrabold leading-[1.02] tracking-[-0.055em]">
          {h.words.map((w, i) => (
            <span key={i} className="w" aria-hidden="true">
              <span className={`wi ${w.hl ? "hl" : ""}`} style={{ ["--i" as string]: i }}>
                {w.t}
              </span>
              {w.hl ? <span className="wi comma" style={{ ["--i" as string]: i }}>,</span> : null}
            </span>
          )).flatMap((el, i) => (i ? [" ", el] : [el]))}
          <Star className="hero-star" />
        </h1>
        <div className="hero-row mt-10 flex flex-col items-start justify-between gap-8 md:mt-12 md:flex-row md:items-end">
          <p className="hero-sub max-w-[32em] text-[19px] text-soft md:text-[21px]">
            {h.sub}
          </p>
          <div className="hero-cta flex shrink-0 flex-col items-start gap-2.5 md:items-end">
            <a className="btn" href={whatsapp}>{h.cta}</a>
            <small className="text-[14px] text-soft">{h.small}</small>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-wrap px-6">
        <div className="stage" aria-label={h.stage}>
          <div className="layer l1"><div className="in">
            <Win domain="sendaoficial.com" src="/img/senda-web.webp" alt={h.alts[0]} w={1265} h={790} />
          </div></div>
          <div className="layer l3"><div className="in">
            <Win domain="Ataraxia · Sant Boi" src="/img/ataraxia-web.webp" alt={h.alts[1]} w={1025} h={640} />
          </div></div>
          <div className="layer l2"><div className="in">
            <Win domain="restartbrunchcoffee.com" src="/img/restart-web.webp" alt={h.alts[2]} w={1265} h={790} />
          </div></div>
          <div className="layer lp"><div className="in">
            <div className="phone"><img src="/img/restart-movil.webp" alt={h.alts[3]} width={488} height={803} /></div>
          </div></div>
        </div>
      </div>
    </section>
  );
}

export function Win({ domain, src, alt, w, h }: { domain: string; src: string; alt: string; w: number; h: number }) {
  return (
    <div className="win">
      <div className="bar"><i /><i /><i /><span>{domain}</span></div>
      <img src={src} alt={alt} width={w} height={h} />
    </div>
  );
}
