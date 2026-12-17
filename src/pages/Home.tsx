import Intro from "../components/Intro";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import CaseStudy from "../components/CaseStudy";
import Star from "../components/Star";
import { CASES, PRICES, STEPS, WHATSAPP, EMAIL } from "../data";
import { useReveal, useScrollProgress } from "../motion";
import { Link } from "react-router-dom";

function Kicker({ children }: { children: string }) {
  return (
    <p className="kicker" data-reveal>
      <Star className="kicker-star h-3 w-3" />
      {children}
    </p>
  );
}

function Divider() {
  return (
    <div className="divider mx-auto max-w-wrap px-6" data-reveal>
      <Star className="h-3.5 w-3.5" />
    </div>
  );
}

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
      <Header />
      <main>
        <Hero />
        <Marquee />

        {/* ---------- TRABAJOS ---------- */}
        <section id="trabajos" className="py-24 md:py-32">
          <div className="mx-auto max-w-wrap px-6">
            <div className="mb-14 grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <Kicker>Trabajos</Kicker>
                <h2 className="h2" data-reveal>Negocios de verdad, webs a su medida.</h2>
              </div>
              <p className="max-w-[28em] text-soft" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                Cada web parte de cómo es el negocio por dentro: quién entra, qué busca y qué tiene que poder hacer desde el móvil en diez segundos.
              </p>
            </div>
            {CASES.map((c, i) => (
              <CaseStudy key={c.n} c={c} flip={i % 2 === 1} />
            ))}
            <div className="next" data-reveal>
              <p>El próximo puede ser tu negocio.</p>
              <a className="btn" href={WHATSAPP}>Escríbenos</a>
            </div>
          </div>
        </section>

        <Divider />

        {/* ---------- PRECIOS ---------- */}
        <section id="precios" className="pb-24 pt-14 md:pb-32">
          <div className="mx-auto max-w-wrap px-6">
            <Kicker>Precios</Kicker>
            <h2 className="h2" data-reveal>Sabes lo que pagas antes de empezar.</h2>
            <div className="prices">
              {PRICES.map((p, i) => (
                <div key={p.name} className="price" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <h3 className="text-[24px] font-bold tracking-[-0.02em]">{p.name}</h3>
                  <p className="amount">{p.amount}</p>
                  <p className="mb-4 text-[15px] text-soft">{p.tax}</p>
                  <p className="text-[17px] text-soft">{p.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[15px] text-soft" data-reveal>Reservas online, tienda o zona de clientes se presupuestan aparte.</p>
          </div>
        </section>

        <Divider />

        {/* ---------- CÓMO TRABAJAMOS ---------- */}
        <section id="como" className="pb-24 pt-14 md:pb-32">
          <div className="mx-auto max-w-wrap px-6">
            <Kicker>Cómo trabajamos</Kicker>
            <h2 className="h2" data-reveal>Cuatro pasos. Cero reuniones.</h2>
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

        <Divider />

        {/* ---------- QUIÉNES ---------- */}
        <section className="pb-28 pt-14 md:pb-36">
          <div className="mx-auto grid max-w-wrap gap-10 px-6 md:grid-cols-[1fr_1.4fr]">
            <div>
              <Kicker>Quiénes somos</Kicker>
              <h2 className="h2" data-reveal>Lluís y Ronny.</h2>
            </div>
            <div>
              <p ref={about} className="about-big" style={{ ["--n" as string]: ABOUT.length }}>
                {ABOUT.map((w, i) => (
                  <span key={i} style={{ ["--i" as string]: i }}>{w} </span>
                ))}
              </p>
              <p className="mt-8 max-w-[34em] text-soft" data-reveal>
                Sin textos de relleno ni fotos de catálogo. Cada web lleva las fotos, los horarios y las palabras del negocio, y si algo cambia, lo cambiamos.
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
              Cuéntanos qué negocio tienes y si ya tienes web. Te respondemos nosotros, no un formulario.
            </p>
            <div className="flex flex-col items-start gap-4 md:items-end" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
              <a className="btn btn-light" href={WHATSAPP}>WhatsApp · 640 77 68 63</a>
              <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
          <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-[#2a2a2a] pt-6 text-[14px] text-[#8a8a8a]">
            <span className="flex items-center gap-2"><Star className="h-3 w-3 text-white" />Raudy · Vilanova i la Geltrú (Barcelona)</span>
            <Link to="/privacidad" className="hover:text-white">Política de privacidad</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
