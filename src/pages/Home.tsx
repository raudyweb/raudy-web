import Intro from "../components/Intro";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Works from "../components/Works";
import MobileBar from "../components/MobileBar";
import Star from "../components/Star";
import { EMAIL, PHONE, wa, useContent } from "../data";
import { privacy } from "../i18n";
import { useReveal, useScrollProgress } from "../motion";
import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Home() {
  const { t, lang, whatsapp } = useContent();
  const ABOUT = t.about.big.split(" ");
  useReveal(lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);
  const steps = useScrollProgress<HTMLOListElement>("through");
  const about = useScrollProgress<HTMLParagraphElement>("enter");
  const contact = useScrollProgress<HTMLElement>("enter");

  return (
    <>
      <Intro />
      <a className="skip" href="#trabajos">{t.ui.skip}</a>
      <Header />
      <main>
        <Hero />
        <Marquee />

        {/* ---------- TRABAJOS ---------- */}
        <section id="trabajos" className="works py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mb-10 grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <h2 className="h2" data-reveal>{t.works.title}</h2>
              </div>
              <p className="max-w-[28em] text-white/65" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                {t.works.lead}
              </p>
            </div>
          </div>
          <Works />
          <div className="mx-auto max-w-wrap px-6">
            <div className="next" data-reveal>
              <p>{t.works.next}</p>
              <a className="btn btn-light" href={whatsapp}>{t.works.nextCta}</a>
            </div>
          </div>
        </section>


        {/* ---------- PRECIOS ---------- */}
        <section id="precios" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <h2 className="h2" data-reveal>{t.prices.title}</h2>
            <div className="prices">
              {t.prices.plans.map((p, i) => (
                <div key={p.name} className="price" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <h3 className="text-[24px] font-bold tracking-[-0.02em]">{p.name}</h3>
                  <p className="amount">{p.amount}</p>
                  <p className="mb-4 text-[15px] text-soft">{p.tax}</p>
                  <p className="grow text-[17px] text-soft">{p.desc}</p>
                  {p.ask ? (
                    <a className="btn btn-sm mt-6 self-start" href={wa(p.ask)}>{t.prices.askWeb}</a>
                  ) : (
                    <p className="price-note mt-6">{p.note}</p>
                  )}
                </div>
              ))}
            </div>
            <dl className="included" data-reveal>
              {t.prices.included.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] text-soft" data-reveal>{t.prices.fine}</p>
          </div>
        </section>


        {/* ---------- CÓMO TRABAJAMOS ---------- */}
        <section id="como" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <h2 className="h2" data-reveal>{t.steps.title}</h2>
            <ol ref={steps} className="steps">
              {t.steps.items.map((s, i) => (
                <li key={s.t} style={{ ["--i" as string]: i }}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>


        {/* ---------- PREGUNTAS ---------- */}
        <section id="preguntas" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto grid max-w-wrap gap-10 px-6 md:grid-cols-[1fr_1.4fr]">
            <h2 className="h2" data-reveal>{t.faq.title}</h2>
            <div className="faq" data-reveal>
              {t.faq.items.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <Star className="faq-star h-3.5 w-3.5 shrink-0" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- QUIÉNES ---------- */}
        <section className="border-t border-line py-24 md:py-32">
          <div className="mx-auto grid max-w-wrap gap-10 px-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="h2" data-reveal>{t.about.title}</h2>
            </div>
            <div>
              <p ref={about} key={lang} className="about-big" style={{ ["--n" as string]: ABOUT.length }}>
                {ABOUT.map((w, i) => (
                  <span key={i} style={{ ["--i" as string]: i }}>{w} </span>
                ))}
              </p>
              <p className="mt-8 max-w-[34em] text-soft" data-reveal>
                {t.about.small}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- CONTACTO ---------- */}
      <footer ref={contact} id="contacto" className="contact">
        <Star className="bigstar" stroke />
        <div className="relative mx-auto max-w-wrap px-6">
          <h2 className="contact-title" data-reveal>
            {t.contact.solid}<span className="outline-text">{t.contact.outline}</span>
          </h2>
          <div className="mt-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <p className="max-w-[28em] text-[20px] text-[#b5b5b5]" data-reveal>
              {t.contact.text}
            </p>
            <div className="flex flex-col items-start gap-4 md:items-end" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
              <a className="btn btn-light" href={whatsapp}>WhatsApp · {PHONE}</a>
              <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-[#2a2a2a] pt-6 text-[14px] text-[#8a8a8a]">
            <span className="flex items-center gap-2"><Star className="h-3 w-3 text-white" />{t.contact.sign}</span>
            <Link to={privacy(lang)} className="hover:text-white">{t.ui.privacy}</Link>
          </div>
        </div>
      </footer>
      <MobileBar />
    </>
  );
}
