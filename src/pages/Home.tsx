import Intro from "../components/Intro";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Works from "../components/Works";
import MobileBar from "../components/MobileBar";
import Star from "../components/Star";
import { PRICES, STEPS, FAQ, WHATSAPP, EMAIL, wa } from "../data";
import { useReveal, useScrollProgress } from "../motion";
import { Link } from "react-router-dom";

const ABOUT =
  "Dos socios de Vilanova que hacen webs para negocios como los de nuestra calle.".split(" ");

export default function Home() {
  useReveal();
  const steps = useScrollProgress<HTMLOListElement>("through");
  const about = useScrollProgress<HTMLParagraphElement>("enter");
  const contact = useScrollProgress<HTMLElement>("enter");

  return (
    <>
      <Intro />
      <a className="skip" href="#trabajos">Saltar a los trabajos</a>
      <Header />
      <main>
        <Hero />
        <Marquee />

        {/* ---------- TRABAJOS ---------- */}
        <section id="trabajos" className="works py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mb-10 grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <h2 className="h2" data-reveal>Negocios de verdad, webs a su medida.</h2>
              </div>
              <p className="max-w-[28em] text-white/65" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                Cada web parte de cómo es el negocio por dentro: quién entra, qué busca y qué tiene que poder hacer desde el móvil en diez segundos.
              </p>
            </div>
          </div>
          <Works />
          <div className="mx-auto max-w-wrap px-6">
            <div className="next" data-reveal>
              <p>El próximo puede ser tu negocio.</p>
              <a className="btn btn-light" href={WHATSAPP}>Escríbenos</a>
            </div>
          </div>
        </section>


        {/* ---------- PRECIOS ---------- */}
        <section id="precios" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <h2 className="h2" data-reveal>Sabes lo que pagas antes de empezar.</h2>
            <div className="prices">
              {PRICES.map((p, i) => (
                <div key={p.name} className="price" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <h3 className="text-[24px] font-bold tracking-[-0.02em]">{p.name}</h3>
                  <p className="amount">{p.amount}</p>
                  <p className="mb-4 text-[15px] text-soft">{p.tax}</p>
                  <p className="grow text-[17px] text-soft">{p.desc}</p>
                  <a className="btn btn-sm mt-6 self-start" href={wa(p.ask)}>{p.name === "Mantenimiento" ? "Pedir mantenimiento" : "Pedir esta web"}</a>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[15px] text-soft" data-reveal>Reservas online, tienda o zona de clientes se presupuestan aparte.</p>
          </div>
        </section>


        {/* ---------- CÓMO TRABAJAMOS ---------- */}
        <section id="como" className="border-t border-line py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <h2 className="h2" data-reveal>Del primer mensaje a tu web publicada.</h2>
            <ol ref={steps} className="steps">
              {STEPS.map((s, i) => (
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
            <h2 className="h2" data-reveal>Lo que nos suelen preguntar.</h2>
            <div className="faq" data-reveal>
              {FAQ.map((f) => (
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
              <h2 className="h2" data-reveal>Lluís y Ronny.</h2>
            </div>
            <div>
              <p ref={about} className="about-big" style={{ ["--n" as string]: ABOUT.length }}>
                {ABOUT.map((w, i) => (
                  <span key={i} style={{ ["--i" as string]: i }}>{w} </span>
                ))}
              </p>
              <p className="mt-8 max-w-[34em] text-soft" data-reveal>
                Cada web lleva las fotos, los horarios y las palabras del negocio, y si algo cambia, lo cambiamos.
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
            ¿Habla<span className="outline-text">mos?</span>
          </h2>
          <div className="mt-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <p className="max-w-[28em] text-[20px] text-[#b5b5b5]" data-reveal>
              Cuéntanos qué negocio tienes y si ya tienes web. Te contestamos Lluís o Ronny.
            </p>
            <div className="flex flex-col items-start gap-4 md:items-end" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
              <a className="btn btn-light" href={WHATSAPP}>WhatsApp · 640 77 68 63</a>
              <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-[#2a2a2a] pt-6 text-[14px] text-[#8a8a8a]">
            <span className="flex items-center gap-2"><Star className="h-3 w-3 text-white" />© 2026 Raudy · Vilanova i la Geltrú (Barcelona)</span>
            <Link to="/privacidad" className="hover:text-white">Política de privacidad</Link>
          </div>
        </div>
      </footer>
      <MobileBar />
    </>
  );
}
