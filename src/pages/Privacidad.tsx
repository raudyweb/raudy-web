import { useEffect } from "react";
import { Link } from "react-router-dom";
import Star from "../components/Star";
import { EMAIL } from "../data";

// PENDIENTE antes de publicar: rellenar apellidos y fecha (marcados con <mark>).
export default function Privacidad() {
  useEffect(() => {
    document.title = "Política de privacidad · Raudy";
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="legal mx-auto max-w-[44rem] px-6 pb-24 pt-10">
      <Link to="/" className="mb-14 flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em]">
        <Star className="h-[22px] w-[22px]" />
        Raudy
      </Link>
      <h1>Política de privacidad</h1>
      <p className="text-soft">Última actualización: <mark>[fecha, por ejemplo 8 de enero de 2027]</mark></p>

      <p>Aquí te explicamos qué hacemos con los datos que nos dejas cuando nos pides información sobre una web, por ejemplo a través de un formulario en Facebook o Instagram.</p>

      <h2>Quién es el responsable</h2>
      <p>
        Lluís <mark>[apellidos]</mark> y Ronny <mark>[apellidos]</mark>, que trabajan bajo el nombre Raudy, en Vilanova i la Geltrú (Barcelona).
        <br />
        Contacto: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · WhatsApp <a href="https://wa.me/34640776863">+34 640 77 68 63</a>
      </p>

      <h2>Qué datos recogemos</h2>
      <ul>
        <li>Tu nombre y tu teléfono.</li>
        <li>El nombre de tu negocio.</li>
        <li>Las respuestas que nos das en el formulario (si ya tienes web y cuándo te gustaría tenerla).</li>
      </ul>
      <p>No te pedimos datos bancarios ni datos sensibles.</p>

      <h2>Para qué los usamos</h2>
      <p>Solo para contestar a tu solicitud, normalmente por WhatsApp o por teléfono, y, si te interesa, prepararte un presupuesto. Nunca los usamos para enviarte publicidad.</p>

      <h2>Base legal</h2>
      <p>Tu consentimiento al enviarnos el formulario, y las gestiones previas a un posible encargo que tú nos pides.</p>

      <h2>Con quién los compartimos</h2>
      <p>No vendemos ni cedemos tus datos a nadie. Para recibirlos, contestarte y guardarlos usamos herramientas de terceros: el formulario de Meta (Facebook e Instagram), WhatsApp y una hoja de cálculo privada. Algunos de estos proveedores pueden tratar datos fuera de la Unión Europea, con las garantías que exige la ley.</p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>Hasta 12 meses si no llegamos a trabajar juntos; después los borramos. Si acabamos haciendo tu web, los guardamos mientras dure el encargo y el tiempo que obligue la ley.</p>

      <h2>Tus derechos</h2>
      <p>Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso u oponerte a él, y retirar tu consentimiento cuando quieras. Escríbenos a <a href={`mailto:${EMAIL}`}>{EMAIL}</a> y te contestamos en menos de un mes.</p>
      <p>Si crees que no te hemos atendido bien, puedes reclamar ante la Agencia Española de Protección de Datos en <a href="https://www.aepd.es">aepd.es</a>.</p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba.</p>

      <p className="mt-16 border-t border-line pt-6 text-[14px] text-soft">Raudy · Webs para negocios del Garraf · Vilanova i la Geltrú</p>
    </main>
  );
}
