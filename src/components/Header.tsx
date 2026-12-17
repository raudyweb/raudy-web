import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Star from "./Star";
import { WHATSAPP } from "../data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""}`}>
      <div className="mx-auto flex max-w-wrap items-center justify-between px-6 py-5">
        <Link to="/" className="logo group flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em] no-underline" aria-label="Raudy, inicio">
          <Star className="logo-star h-[22px] w-[22px]" />
          Raudy
        </Link>
        <nav className="flex items-center gap-7 text-[15px]">
          <a className="navlink hidden md:inline" href="/#trabajos">Trabajos</a>
          <a className="navlink hidden md:inline" href="/#precios">Precios</a>
          <a className="navlink hidden md:inline" href="/#como">Cómo trabajamos</a>
          <a className="font-semibold underline decoration-2 underline-offset-[6px]" href={WHATSAPP}>WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
