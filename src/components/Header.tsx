import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Star from "./Star";
import { useContent } from "../data";
import { home } from "../i18n";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { t, lang, whatsapp } = useContent();
  const base = lang === "ca" ? "/ca" : "/";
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
        <Link to={home(lang)} className="logo group flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em] no-underline" aria-label={t.ui.home}>
          <Star className="logo-star h-[22px] w-[22px]" />
          Raudy
        </Link>
        <nav className="flex items-center gap-5 text-[15px] md:gap-7">
          <a className="navlink hidden md:inline" href={`${base}#trabajos`}>{t.ui.nav.works}</a>
          <a className="navlink hidden md:inline" href={`${base}#precios`}>{t.ui.nav.prices}</a>
          <a className="navlink hidden md:inline" href={`${base}#como`}>{t.ui.nav.how}</a>
          <span className="lang" role="group" aria-label={t.ui.langLabel}>
            <Link to="/" lang="es" aria-current={lang === "es" ? "true" : undefined}>ES</Link>
            <Link to="/ca" lang="ca" aria-current={lang === "ca" ? "true" : undefined}>CA</Link>
          </span>
          <a className="font-semibold underline decoration-2 underline-offset-[6px]" href={whatsapp}>WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
