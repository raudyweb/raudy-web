import { useLang, type Lang } from "./i18n";

export const EMAIL = "raudy.web@gmail.com";
export const PHONE = "640 77 68 63";

/** Enlace a WhatsApp con el mensaje ya escrito, para que el cliente solo pulse Enviar. */
export const wa = (text: string) => `https://wa.me/34640776863?text=${encodeURIComponent(text)}`;

/** Lo que no cambia entre idiomas: enlaces e imágenes de cada trabajo. */
const SHOTS = [
  { n: "01", name: "Restart Brunch & Coffee", url: "https://www.restartbrunchcoffee.com", domain: "restartbrunchcoffee.com", full: "/img/restart-full.webp", fullH: 4550, mobile: "/img/restart-movil.webp", mobileH: 803, dur: "9s", dark: true },
  { n: "02", name: "Senda", url: "https://sendaoficial.com", domain: "sendaoficial.com", full: "/img/senda-full.webp", fullH: 1966, mobile: "/img/senda-movil.webp", mobileH: 900, dur: "5s", dark: false },
  { n: "03", name: "Ataraxia", url: "https://diseno-referencia.ataraxia-4be.pages.dev", domain: "Ataraxia · Sant Boi", full: "/img/ataraxia-full.webp", fullH: 2936, mobile: "/img/ataraxia-movil.webp", mobileH: 900, dur: "7s", dark: true },
];

type CaseText = { kind: string; badge?: string; what: string; points: string[]; linkText: string; ask: string };
export type Case = (typeof SHOTS)[number] & CaseText;

type Content = {
  meta: { title: string; description: string };
  ui: {
    skip: string; nav: { works: string; prices: string; how: string }; langLabel: string;
    want: string; hintMouse: string; hintTouch: string; worksHint: string; worksNav: string;
    shotAlt: (name: string) => string; mobileAlt: (name: string) => string; tapLabel: (name: string) => string;
    mobileBar: string; privacy: string; home: string;
  };
  waDefault: string;
  hero: { words: { t: string; hl?: boolean }[]; label: string; sub: string; cta: string; small: string; stage: string; alts: [string, string, string, string] };
  facts: [string, string][];
  works: { title: string; lead: string; next: string; nextCta: string };
  cases: CaseText[];
  prices: { title: string; fine: string; included: [string, string][]; askWeb: string; plans: { name: string; amount: string; tax: string; desc: string; ask?: string; note?: string }[] };
  steps: { title: string; items: { t: string; d: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  about: { title: string; big: string; small: string };
  contact: { solid: string; outline: string; text: string; sign: string };
};

export const CONTENT: Record<Lang, Content> = {
  es: {
    meta: {
      title: "Raudy · Webs para negocios de Vilanova i la Geltrú",
      description: "Lluís y Ronny diseñan, publican y mantienen webs para cafés, tiendas y centros de Vilanova y el Garraf. Desde 390 € + IVA.",
    },
    ui: {
      skip: "Saltar a los trabajos",
      nav: { works: "Trabajos", prices: "Precios", how: "Cómo trabajamos" },
      langLabel: "Idioma",
      want: "Quiero una así",
      hintMouse: "Pasa el ratón por la captura para recorrer la web",
      hintTouch: "Toca la captura para recorrer la web",
      worksHint: "Sigue bajando: cada web se recorre entera",
      worksNav: "Trabajos",
      shotAlt: (n) => `Web de ${n} entera, recorrida al hacer scroll`,
      mobileAlt: (n) => `Web de ${n} en el móvil`,
      tapLabel: (n) => `Recorrer la web de ${n}`,
      mobileBar: "Escríbenos por WhatsApp",
      privacy: "Política de privacidad",
      home: "Raudy, inicio",
    },
    waDefault: "Hola, me interesa una web para mi negocio",
    hero: {
      words: [{ t: "Webs" }, { t: "con" }, { t: "alma" }, { t: "de" }, { t: "barrio", hl: true }, { t: "hechas" }, { t: "en" }, { t: "Vilanova." }],
      label: "Webs con alma de barrio, hechas en Vilanova.",
      sub: "Somos Lluís y Ronny. Diseñamos, publicamos y mantenemos webs para cafés, tiendas y centros como el tuyo, con tus fotos, tu carta y tu forma de hablar.",
      cta: "Cuéntanos tu negocio",
      small: "Por WhatsApp · desde 390 € + IVA",
      stage: "Tres webs hechas por Raudy",
      alts: ["Portada de la tienda online de Senda", "Portada de la web de Ataraxia", "Portada de la web de Restart Brunch & Coffee", "La web de Restart en el móvil"],
    },
    facts: [
      ["Vilanova i la Geltrú", "de aquí"],
      ["Un solo canal", "WhatsApp"],
      ["Precio cerrado", "antes de empezar"],
      ["Dominio a tu nombre", "siempre tuyo"],
      ["Revisión en tu móvil", "antes de publicar"],
      ["Cambios", "cuando los necesites"],
    ],
    works: {
      title: "Negocios de verdad, webs a su medida.",
      lead: "Cada web parte de cómo es el negocio por dentro: quién entra, qué busca y qué tiene que poder hacer desde el móvil.",
      next: "El próximo puede ser tu negocio.",
      nextCta: "Escríbenos",
    },
    cases: [
      {
        kind: "Cafetería · Vilanova i la Geltrú",
        what: "Café de especialidad, brunch y repostería sin gluten junto a la Plaça de la Vila.",
        points: [
          "Web en cuatro idiomas: castellano, catalán, inglés y francés.",
          "Aviso en directo de si está abierto y a qué hora cierra.",
          "Taller barista, café en grano y la carta, cada cosa a un toque.",
          "Enlace directo a sus más de 300 reseñas de Google.",
        ],
        linkText: "Ver la web",
        ask: "Hola, he visto la web de Restart y me gustaría una así para mi negocio.",
      },
      {
        kind: "Tienda online · velas e inciensos",
        what: "Velas de miel, inciensos y porta inciensos, con envío a toda la península.",
        points: [
          "Tienda completa: catálogo, carrito y pago seguro.",
          "Portada con las novedades y los más vendidos, con su precio.",
          "Colecciones por tipo de producto y precio «desde».",
          "Reseñas por producto y boletín para su comunidad.",
        ],
        linkText: "Ver la tienda",
        ask: "Hola, he visto la tienda de Senda y me gustaría una tienda online para mi negocio.",
      },
      {
        kind: "Centro de terapias · Sant Boi de Llobregat",
        badge: "En proceso",
        what: "Masajes, reiki, flores de Bach y sonoterapia, solo con cita previa.",
        points: [
          "En el móvil, WhatsApp, Llamar y Cómo llegar siempre a mano.",
          "Horario día a día, con mañanas y tardes separadas.",
          "Tarjeta regalo que se pide con un mensaje.",
          "El mapa de Google solo se carga si el visitante lo pide.",
        ],
        linkText: "Ver la propuesta",
        ask: "Hola, he visto la web de Ataraxia y me gustaría una así para mi negocio.",
      },
    ],
    prices: {
      title: "Sabes lo que pagas antes de empezar.",
      fine: "Reservas online, tienda o zona de clientes se presupuestan aparte.",
      included: [
        ["Incluido en el precio", "Diseño, montaje con tus fotos y textos, publicación y alojamiento de la web."],
        ["Aparte, a tu nombre", "El dominio (tuweb.com): lo compras tú y lo pagas tú cada año. Te ayudamos a hacerlo y lo dejamos configurado."],
      ],
      askWeb: "Pedir esta web",
      plans: [
        { name: "Web sencilla", amount: "390 €", tax: "desde · + IVA", desc: "Una página con 1 a 3 secciones: quién eres, qué ofreces, tu horario y cómo llegar.", ask: "Hola, me interesa la web sencilla (1 a 3 secciones) para mi negocio." },
        { name: "Web completa", amount: "690–890 €", tax: "+ IVA", desc: "De 4 a 5 páginas: carta o servicios, galería, tu historia y contacto.", ask: "Hola, me interesa la web completa (4 a 5 páginas) para mi negocio." },
        { name: "Mantenimiento", amount: "29 €", tax: "al mes · + IVA", desc: "Cambios de horario, carta, precios y fotos cuando los necesites.", note: "Para las webs que hacemos nosotros, una vez publicadas." },
      ],
    },
    steps: {
      title: "Del primer mensaje a tu web publicada.",
      items: [
        { t: "Nos cuentas tu negocio", d: "Por WhatsApp: qué vendes, a quién y qué quieres que hagan al entrar." },
        { t: "Te pasamos precio", d: "Cerrado, con lo que incluye, antes de tocar nada." },
        { t: "Hacemos la web", d: "Con tus fotos y tus textos. La revisas en el móvil antes de publicarla." },
        { t: "Si quieres, la mantenemos", d: "Por 29 € al mes: nos escribes un cambio y lo hacemos. Cada mes te contamos qué hemos tocado." },
      ],
    },
    faq: {
      title: "Lo que nos suelen preguntar.",
      items: [
        { q: "¿El dominio es mío?", a: "Sí. Lo compras tú, a tu nombre y con tu tarjeta, y te ayudamos a hacerlo. Es tuyo siempre, también si un día dejas de trabajar con nosotros." },
        { q: "¿Dónde está alojada la web? ¿Se paga aparte?", a: "La alojamos nosotros, sin coste aparte. Solo pagas la web, el dominio y, si lo quieres, el mantenimiento." },
        { q: "¿Qué incluye el mantenimiento de 29 € al mes?", a: "Cambios de horario, carta, precios y fotos cuando los necesites. Nos los pides por WhatsApp y cada mes te contamos qué hemos tocado. Es para las webs que hacemos nosotros, una vez publicadas." },
        { q: "¿Y si necesito reservas online, tienda o zona de clientes?", a: "Se presupuestan aparte, con el precio cerrado antes de empezar. Senda, por ejemplo, es una tienda online completa con carrito y pago." },
        { q: "¿Tenemos que quedar o hacer llamadas?", a: "No hace falta. Todo va por WhatsApp: nos cuentas tu negocio, te pasamos precio y revisas la web en tu móvil antes de publicarla." },
        { q: "¿Qué necesitáis de mí?", a: "Tus fotos y lo que quieras contar: horario, carta o servicios, y cómo llegar. Con eso preparamos la web con tus palabras." },
      ],
    },
    about: {
      title: "Lluís y Ronny.",
      big: "Dos socios de Vilanova que hacen webs para negocios como los de nuestra calle.",
      small: "Cada web lleva las fotos, los horarios y las palabras del negocio, y si algo cambia, lo cambiamos.",
    },
    contact: {
      solid: "¿Habla",
      outline: "mos?",
      text: "Cuéntanos qué negocio tienes y si ya tienes web. Te contestamos Lluís o Ronny.",
      sign: `© ${new Date().getFullYear()} Raudy · Vilanova i la Geltrú (Barcelona)`,
    },
  },

  ca: {
    meta: {
      title: "Raudy · Webs per a negocis de Vilanova i la Geltrú",
      description: "En Lluís i en Ronny dissenyen, publiquen i mantenen webs per a cafeteries, botigues i centres de Vilanova i el Garraf. Des de 390 € + IVA.",
    },
    ui: {
      skip: "Salta als treballs",
      nav: { works: "Treballs", prices: "Preus", how: "Com treballem" },
      langLabel: "Idioma",
      want: "En vull una així",
      hintMouse: "Passa el ratolí per la captura per recórrer la web",
      hintTouch: "Toca la captura per recórrer la web",
      worksHint: "Continua baixant: cada web es recorre sencera",
      worksNav: "Treballs",
      shotAlt: (n) => `Web de ${n} sencera, recorreguda en fer scroll`,
      mobileAlt: (n) => `Web de ${n} al mòbil`,
      tapLabel: (n) => `Recórrer la web de ${n}`,
      mobileBar: "Escriu-nos per WhatsApp",
      privacy: "Política de privacitat",
      home: "Raudy, inici",
    },
    waDefault: "Hola, m'interessa una web per al meu negoci",
    hero: {
      words: [{ t: "Webs" }, { t: "amb" }, { t: "ànima" }, { t: "de" }, { t: "barri", hl: true }, { t: "fetes" }, { t: "a" }, { t: "Vilanova." }],
      label: "Webs amb ànima de barri, fetes a Vilanova.",
      sub: "Som en Lluís i en Ronny. Dissenyem, publiquem i mantenim webs per a cafeteries, botigues i centres com el teu, amb les teves fotos, la teva carta i la teva manera de parlar.",
      cta: "Explica'ns el teu negoci",
      small: "Per WhatsApp · des de 390 € + IVA",
      stage: "Tres webs fetes per Raudy",
      alts: ["Portada de la botiga en línia de Senda", "Portada de la web d'Ataraxia", "Portada de la web de Restart Brunch & Coffee", "La web de Restart al mòbil"],
    },
    facts: [
      ["Vilanova i la Geltrú", "d'aquí"],
      ["Un sol canal", "WhatsApp"],
      ["Preu tancat", "abans de començar"],
      ["Domini a nom teu", "sempre teu"],
      ["Revisió al teu mòbil", "abans de publicar"],
      ["Canvis", "quan els necessitis"],
    ],
    works: {
      title: "Negocis de debò, webs a la seva mida.",
      lead: "Cada web parteix de com és el negoci per dins: qui hi entra, què busca i què ha de poder fer des del mòbil.",
      next: "El pròxim pot ser el teu negoci.",
      nextCta: "Escriu-nos",
    },
    cases: [
      {
        kind: "Cafeteria · Vilanova i la Geltrú",
        what: "Cafè d'especialitat, brunch i rebosteria sense gluten al costat de la plaça de la Vila.",
        points: [
          "Web en quatre idiomes: castellà, català, anglès i francès.",
          "Avís en directe de si és obert i a quina hora tanca.",
          "Taller de barista, cafè en gra i la carta, cada cosa a un toc.",
          "Enllaç directe a les seves més de 300 ressenyes de Google.",
        ],
        linkText: "Veure la web",
        ask: "Hola, he vist la web de Restart i m'agradaria una web així per al meu negoci.",
      },
      {
        kind: "Botiga en línia · espelmes i encens",
        what: "Espelmes de mel, encens i porta-encens, amb enviament a tota la península.",
        points: [
          "Botiga completa: catàleg, cistella i pagament segur.",
          "Portada amb les novetats i els més venuts, amb el seu preu.",
          "Col·leccions per tipus de producte i preu «des de».",
          "Ressenyes per producte i butlletí per a la seva comunitat.",
        ],
        linkText: "Veure la botiga",
        ask: "Hola, he vist la botiga de Senda i m'agradaria una botiga en línia per al meu negoci.",
      },
      {
        kind: "Centre de teràpies · Sant Boi de Llobregat",
        badge: "En procés",
        what: "Massatges, reiki, flors de Bach i sonoteràpia, només amb cita prèvia.",
        points: [
          "Al mòbil, WhatsApp, Trucar i Com arribar sempre a mà.",
          "Horari dia a dia, amb els matins i les tardes separats.",
          "Targeta regal que es demana amb un missatge.",
          "El mapa de Google només es carrega si el visitant ho demana.",
        ],
        linkText: "Veure la proposta",
        ask: "Hola, he vist la web d'Ataraxia i m'agradaria una web així per al meu negoci.",
      },
    ],
    prices: {
      title: "Saps què pagues abans de començar.",
      fine: "Les reserves en línia, la botiga o la zona de clients es pressuposten a part.",
      included: [
        ["Inclòs en el preu", "Disseny, muntatge amb les teves fotos i textos, publicació i allotjament de la web."],
        ["A part, a nom teu", "El domini (lateva.com): el compres tu i el pagues tu cada any. T'ajudem a fer-ho i el deixem configurat."],
      ],
      askWeb: "Demana aquesta web",
      plans: [
        { name: "Web senzilla", amount: "390 €", tax: "des de · + IVA", desc: "Una pàgina amb d'1 a 3 seccions: qui ets, què ofereixes, el teu horari i com arribar-hi.", ask: "Hola, m'interessa la web senzilla (d'1 a 3 seccions) per al meu negoci." },
        { name: "Web completa", amount: "690–890 €", tax: "+ IVA", desc: "De 4 a 5 pàgines: carta o serveis, galeria, la teva història i contacte.", ask: "Hola, m'interessa la web completa (de 4 a 5 pàgines) per al meu negoci." },
        { name: "Manteniment", amount: "29 €", tax: "al mes · + IVA", desc: "Canvis d'horari, carta, preus i fotos quan els necessitis.", note: "Per a les webs que fem nosaltres, un cop publicades." },
      ],
    },
    steps: {
      title: "Del primer missatge a la teva web publicada.",
      items: [
        { t: "Ens expliques el teu negoci", d: "Per WhatsApp: què vens, a qui i què vols que facin quan hi entrin." },
        { t: "Et passem preu", d: "Tancat, amb tot el que inclou, abans de tocar res." },
        { t: "Fem la web", d: "Amb les teves fotos i els teus textos. La revises al mòbil abans de publicar-la." },
        { t: "Si vols, la mantenim", d: "Per 29 € al mes: ens escrius un canvi i el fem. Cada mes t'expliquem què hem tocat." },
      ],
    },
    faq: {
      title: "El que ens solen preguntar.",
      items: [
        { q: "El domini és meu?", a: "Sí. El compres tu, a nom teu i amb la teva targeta, i t'ajudem a fer-ho. És teu sempre, també si un dia deixes de treballar amb nosaltres." },
        { q: "On s'allotja la web? Es paga a part?", a: "L'allotgem nosaltres, sense cost a part. Només pagues la web, el domini i, si el vols, el manteniment." },
        { q: "Què inclou el manteniment de 29 € al mes?", a: "Canvis d'horari, carta, preus i fotos quan els necessitis. Ens els demanes per WhatsApp i cada mes t'expliquem què hem tocat. És per a les webs que fem nosaltres, un cop publicades." },
        { q: "I si necessito reserves en línia, botiga o zona de clients?", a: "Es pressuposten a part, amb el preu tancat abans de començar. Senda, per exemple, és una botiga en línia completa amb cistella i pagament." },
        { q: "Hem de quedar o fer trucades?", a: "No cal. Tot va per WhatsApp: ens expliques el teu negoci, et passem preu i revises la web al mòbil abans de publicar-la." },
        { q: "Què necessiteu de mi?", a: "Les teves fotos i el que vulguis explicar: horari, carta o serveis, i com arribar-hi. Amb això preparem la web amb les teves paraules." },
      ],
    },
    about: {
      title: "Lluís i Ronny.",
      big: "Dos socis de Vilanova que fan webs per a negocis com els del nostre carrer.",
      small: "Cada web porta les fotos, els horaris i les paraules del negoci, i si alguna cosa canvia, la canviem.",
    },
    contact: {
      solid: "Par",
      outline: "lem?",
      text: "Explica'ns quin negoci tens i si ja tens web. Et contestem en Lluís o en Ronny.",
      sign: `© ${new Date().getFullYear()} Raudy · Vilanova i la Geltrú (Barcelona)`,
    },
  },
};

/** Textos del idioma de la página actual. */
export function useContent() {
  const lang = useLang();
  const t = CONTENT[lang];
  const cases: Case[] = SHOTS.map((s, i) => ({ ...s, ...t.cases[i] }));
  return { lang, t, cases, whatsapp: wa(t.waDefault) };
}
