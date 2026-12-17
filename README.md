# Web de Raudy

Mismo montaje que la web de Restart: React + Vite + Tailwind, publicada en Cloudflare Pages.

## Trabajar en local
```
npm install
npm run dev
```

## Publicar en Cloudflare (Workers)
- Comando de build: `npm run build`
- Comando de despliegue: `npx wrangler deploy` (lee `wrangler.jsonc`, que publica la carpeta `dist`)
- `wrangler.jsonc` hace que /privacidad funcione también al recargar la página.

## Dónde está cada cosa
- `src/data.ts`: todos los textos en castellano (`es`) y catalán (`ca`). Para añadir un cliente nuevo: sus capturas y enlace en `SHOTS`, y sus textos en `cases` de cada idioma.
- Idiomas: castellano en `/`, catalán en `/ca` (privacidad en `/privacidad` y `/ca/privacitat`).
- `src/components/`: cabecera, portada, cinta de datos, casos y telón de la estrella.
- `src/pages/Privacidad.tsx`: política de privacidad en los dos idiomas. Si cambia, actualizar la fecha.
- `src/index.css`: estilos y todas las animaciones.
- `src/motion.ts`: aparición al hacer scroll y efectos que siguen al scroll.
- `public/img/`: capturas de las webs de clientes.

## Animaciones
- Telón con la estrella: solo la primera vez que alguien entra en cada visita.
- Titular que sube palabra a palabra, estrella que gira despacio.
- Las tres webs de la portada entran al cargar y se abren al hacer scroll.
- Cinta de datos en movimiento (se para con el ratón encima).
- Bloques que aparecen al hacer scroll (mismo sistema que Restart).
- Capturas de clientes que se recorren solas al pasar el ratón o tocarlas.
- Línea de "Cómo trabajamos" que se dibuja con el scroll y enciende cada paso.
- Frase de "Quiénes somos" que se enciende palabra a palabra al leer.
- Estrella grande del pie que gira con el scroll.
- Si el móvil o el ordenador tiene activado "reducir movimiento", casi todo se queda quieto.
