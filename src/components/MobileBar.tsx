import { useEffect, useState } from "react";
import { useContent } from "../data";

/**
 * Botón de WhatsApp fijo abajo en el móvil: aparece cuando el botón de la
 * portada ya no se ve y se esconde al llegar al contacto (allí ya hay uno).
 */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  const { t, whatsapp } = useContent();
  useEffect(() => {
    const cta = document.querySelector(".hero-cta");
    const contact = document.querySelector("#contacto");
    if (!cta || !contact || typeof IntersectionObserver === "undefined") return;
    let ctaVisible = true;
    let contactVisible = false;
    const sync = () => setShow(!ctaVisible && !contactVisible);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) ctaVisible = e.isIntersecting || e.boundingClientRect.top > 0;
        if (e.target === contact) contactVisible = e.isIntersecting;
      }
      sync();
    });
    io.observe(cta);
    io.observe(contact);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`mobile-bar ${show ? "is-shown" : ""}`} aria-hidden={!show}>
      <a className="btn w-full" href={whatsapp} tabIndex={show ? 0 : -1}>
        {t.ui.mobileBar}
      </a>
    </div>
  );
}
