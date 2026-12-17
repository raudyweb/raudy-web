import { useEffect } from "react";
import { Link } from "react-router-dom";
import Star from "../components/Star";
import { EMAIL } from "../data";
import { home, useLang } from "../i18n";

// PENDIENTE antes de publicar: rellenar apellidos y fecha (marcados con <mark>), en los dos idiomas.
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const Wa = () => <a href="https://wa.me/34640776863">+34 640 77 68 63</a>;

export default function Privacidad() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "ca" ? "Política de privacitat · Raudy" : "Política de privacidad · Raudy";
    window.scrollTo(0, 0);
  }, [lang]);
  return (
    <main className="legal mx-auto max-w-[44rem] px-6 pb-24 pt-10">
      <Link to={home(lang)} className="mb-14 flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em]">
        <Star className="h-[22px] w-[22px]" />
        Raudy
      </Link>
      {lang === "ca" ? <Ca /> : <Es />}
    </main>
  );
}

function Es() {
  return (
    <>
      <h1>Política de privacidad</h1>
      <p className="text-soft">Última actualización: <mark>[fecha, por ejemplo 8 de enero de 2027]</mark></p>
      <p>Aquí te explicamos qué hacemos con los datos que nos dejas cuando nos pides información sobre una web, por ejemplo a través de un formulario en Facebook o Instagram.</p>
      <h2>Quién es el responsable</h2>
      <p>
        Lluís <mark>[apellidos]</mark> y Ronny <mark>[apellidos]</mark>, que trabajan bajo el nombre Raudy, en Vilanova i la Geltrú (Barcelona).
        <br />
        Contacto: <Mail /> · WhatsApp <Wa />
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
      <p>Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso u oponerte a él, y retirar tu consentimiento cuando quieras. Escríbenos a <Mail /> y te contestamos en menos de un mes.</p>
      <p>Si crees que no te hemos atendido bien, puedes reclamar ante la Agencia Española de Protección de Datos en <a href="https://www.aepd.es">aepd.es</a>.</p>
      <h2>Cambios</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba.</p>
      <p className="mt-16 border-t border-line pt-6 text-[14px] text-soft">Raudy · Webs para negocios del Garraf · Vilanova i la Geltrú</p>
    </>
  );
}

function Ca() {
  return (
    <>
      <h1>Política de privacitat</h1>
      <p className="text-soft">Darrera actualització: <mark>[data, per exemple 8 de gener de 2027]</mark></p>
      <p>Aquí t'expliquem què fem amb les dades que ens deixes quan ens demanes informació sobre una web, per exemple a través d'un formulari a Facebook o Instagram.</p>
      <h2>Qui n'és el responsable</h2>
      <p>
        Lluís <mark>[cognoms]</mark> i Ronny <mark>[cognoms]</mark>, que treballen amb el nom Raudy, a Vilanova i la Geltrú (Barcelona).
        <br />
        Contacte: <Mail /> · WhatsApp <Wa />
      </p>
      <h2>Quines dades recollim</h2>
      <ul>
        <li>El teu nom i el teu telèfon.</li>
        <li>El nom del teu negoci.</li>
        <li>Les respostes que ens dones al formulari (si ja tens web i quan t'agradaria tenir-la).</li>
      </ul>
      <p>No et demanem dades bancàries ni dades sensibles.</p>
      <h2>Per a què les fem servir</h2>
      <p>Només per respondre la teva sol·licitud, normalment per WhatsApp o per telèfon, i, si t'interessa, preparar-te un pressupost. No les fem servir mai per enviar-te publicitat.</p>
      <h2>Base legal</h2>
      <p>El teu consentiment en enviar-nos el formulari, i les gestions prèvies a un possible encàrrec que tu ens demanes.</p>
      <h2>Amb qui les compartim</h2>
      <p>No venem ni cedim les teves dades a ningú. Per rebre-les, respondre't i guardar-les fem servir eines de tercers: el formulari de Meta (Facebook i Instagram), WhatsApp i un full de càlcul privat. Alguns d'aquests proveïdors poden tractar dades fora de la Unió Europea, amb les garanties que exigeix la llei.</p>
      <h2>Quant de temps les guardem</h2>
      <p>Fins a 12 mesos si no arribem a treballar junts; després les esborrem. Si acabem fent la teva web, les guardem mentre duri l'encàrrec i el temps que obligui la llei.</p>
      <h2>Els teus drets</h2>
      <p>Pots demanar-nos veure les teves dades, corregir-les, esborrar-les, limitar-ne l'ús o oposar-t'hi, i retirar el teu consentiment quan vulguis. Escriu-nos a <Mail /> i et responem en menys d'un mes.</p>
      <p>Si creus que no t'hem atès bé, pots reclamar davant l'Agència Espanyola de Protecció de Dades a <a href="https://www.aepd.es">aepd.es</a>.</p>
      <h2>Canvis</h2>
      <p>Si canviem aquesta política, actualitzarem la data de dalt.</p>
      <p className="mt-16 border-t border-line pt-6 text-[14px] text-soft">Raudy · Webs per a negocis del Garraf · Vilanova i la Geltrú</p>
    </>
  );
}
