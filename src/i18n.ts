import { useLocation } from "react-router-dom";

export type Lang = "es" | "ca";

/** El catalán vive bajo /ca (como en Restart); el castellano en la raíz. */
export function useLang(): Lang {
  const { pathname } = useLocation();
  return pathname === "/ca" || pathname.startsWith("/ca/") ? "ca" : "es";
}

/** Ruta de inicio de cada idioma. */
export const home = (lang: Lang) => (lang === "ca" ? "/ca" : "/");
export const privacy = (lang: Lang) => (lang === "ca" ? "/ca/privacitat" : "/privacidad");
