export const WHATSAPP =
  "https://wa.me/34640776863?text=Hola%2C%20me%20interesa%20una%20web%20para%20mi%20negocio";
export const EMAIL = "raudy.web@gmail.com";

/** Enlace a WhatsApp con el mensaje ya escrito, para que el cliente solo pulse Enviar. */
export const wa = (text: string) => `https://wa.me/34640776863?text=${encodeURIComponent(text)}`;

export type Case = {
  n: string;
  kind: string;
  name: string;
  badge?: string;
  what: string;
  points: string[];
  url: string;
  linkText: string;
  /** mensaje de WhatsApp ya escrito para "Quiero una así" */
  ask: string;
  domain: string;
  full: string;
  /** alto de la captura entera (ancho 640) */
  fullH: number;
  mobile: string;
  mobileH: number;
  dur: string;
  dark: boolean;
};

export const CASES: Case[] = [
  {
    n: "01",
    kind: "Cafetería · Vilanova i la Geltrú",
    name: "Restart Brunch & Coffee",
    what: "Café de especialidad, brunch y repostería sin gluten junto a la Plaça de la Vila.",
    points: [
      "Web en cuatro idiomas: castellano, catalán, inglés y francés.",
      "Aviso en directo de si está abierto y a qué hora cierra.",
      "Taller barista, café en grano y la carta, cada cosa a un toque.",
      "Enlace directo a sus más de 300 reseñas de Google.",
    ],
    url: "https://www.restartbrunchcoffee.com",
    linkText: "Ver la web",
    ask: "Hola, he visto la web de Restart y me gustaría una así para mi negocio.",
    domain: "restartbrunchcoffee.com",
    full: "/img/restart-full.webp",
    fullH: 4550,
    mobile: "/img/restart-movil.webp",
    mobileH: 803,
    dur: "9s",
    dark: true,
  },
  {
    n: "02",
    kind: "Tienda online · velas e inciensos",
    name: "Senda",
    what: "Velas de miel, inciensos y porta inciensos, con envío a toda la península.",
    points: [
      "Tienda completa: catálogo, carrito y pago seguro.",
      "Kit de Navidad destacado en portada, con sus pasos de uso.",
      "Colecciones por tipo de producto y precio «desde».",
      "Reseñas por producto y boletín para su comunidad.",
    ],
    url: "https://sendaoficial.com",
    linkText: "Ver la tienda",
    ask: "Hola, he visto la tienda de Senda y me gustaría una tienda online para mi negocio.",
    domain: "sendaoficial.com",
    full: "/img/senda-full.webp",
    fullH: 1966,
    mobile: "/img/senda-movil.webp",
    mobileH: 900,
    dur: "5s",
    dark: false,
  },
  {
    n: "03",
    kind: "Centro de terapias · Sant Boi de Llobregat",
    name: "Ataraxia",
    badge: "En proceso",
    what: "Masajes, reiki, flores de Bach y sonoterapia, solo con cita previa.",
    points: [
      "En el móvil, WhatsApp, Llamar y Cómo llegar siempre a mano.",
      "Horario día a día, con mañanas y tardes separadas.",
      "Tarjeta regalo que se pide con un mensaje.",
      "El mapa de Google solo se carga si el visitante lo pide.",
    ],
    url: "https://diseno-referencia.ataraxia-4be.pages.dev",
    linkText: "Ver la propuesta",
    ask: "Hola, he visto la web de Ataraxia y me gustaría una así para mi negocio.",
    domain: "Ataraxia · Sant Boi",
    full: "/img/ataraxia-full.webp",
    fullH: 2936,
    mobile: "/img/ataraxia-movil.webp",
    mobileH: 900,
    dur: "7s",
    dark: true,
  },
];

export const PRICES = [
  { name: "Web sencilla", ask: "Hola, me interesa la web sencilla (1 a 3 secciones) para mi negocio.", amount: "390 €", tax: "desde · + IVA", desc: "Una página con 1 a 3 secciones: quiénes sois, qué ofrecéis, horario y cómo llegar." },
  { name: "Web completa", ask: "Hola, me interesa la web completa (4 a 5 páginas) para mi negocio.", amount: "690–890 €", tax: "+ IVA", desc: "De 4 a 5 páginas: carta o servicios, galería, sobre vosotros y contacto." },
  { name: "Mantenimiento", ask: "Hola, ya tengo web y me interesa el mantenimiento mensual.", amount: "29 €", tax: "al mes · + IVA", desc: "Cambios de horario, carta, precios y fotos cuando los necesites." },
];

export const STEPS = [
  { t: "Nos cuentas tu negocio", d: "Por WhatsApp: qué vendes, a quién y qué quieres que hagan al entrar." },
  { t: "Te pasamos precio", d: "Cerrado, con lo que incluye, antes de tocar nada." },
  { t: "Hacemos la web", d: "Con tus fotos y tus textos. La revisas en el móvil antes de publicarla." },
  { t: "La mantenemos", d: "Nos escribes un cambio y lo hacemos. Cada mes te contamos qué hemos tocado." },
];

export const FAQ = [
  {
    q: "¿El dominio es mío?",
    a: "Sí. Se registra a tu nombre y es tuyo siempre, también si un día dejas de trabajar con nosotros.",
  },
  {
    q: "¿Qué incluye el mantenimiento de 29 € al mes?",
    a: "Cambios de horario, carta, precios y fotos cuando los necesites. Nos los pides por WhatsApp y cada mes te contamos qué hemos tocado.",
  },
  {
    q: "¿Y si necesito reservas online, tienda o zona de clientes?",
    a: "Se presupuestan aparte, con el precio cerrado antes de empezar. Senda, por ejemplo, es una tienda online completa con carrito y pago.",
  },
  {
    q: "¿Tenemos que quedar o hacer llamadas?",
    a: "No hace falta. Todo va por WhatsApp: nos cuentas tu negocio, te pasamos precio y revisas la web en tu móvil antes de publicarla.",
  },
  {
    q: "¿Qué necesitáis de mí?",
    a: "Tus fotos y lo que quieras contar: horario, carta o servicios, y cómo llegar. Con eso preparamos la web con tus palabras.",
  },
];

export const FACTS = [
  ["Vilanova i la Geltrú", "de aquí"],
  ["Un solo canal", "WhatsApp"],
  ["Precio cerrado", "antes de empezar"],
  ["Dominio a tu nombre", "siempre tuyo"],
  ["Revisión en tu móvil", "antes de publicar"],
  ["Cambios", "cuando los necesites"],
];
