import { useEffect, useState } from "react";
import Star from "./Star";
import { reducedMotion } from "../motion";

/** Telón con la estrella: solo la primera vez que alguien entra (por sesión). */
export default function Intro() {
  const [show] = useState(() => {
    try {
      return !sessionStorage.getItem("raudy-intro") && !reducedMotion();
    } catch {
      return false;
    }
  });
  const [gone, setGone] = useState(!show);
  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("raudy-intro", "1");
    document.documentElement.classList.add("intro-on");
    const t = setTimeout(() => {
      setGone(true);
      document.documentElement.classList.remove("intro-on");
    }, 1500);
    return () => clearTimeout(t);
  }, [show]);
  if (gone) return null;
  return (
    <div className="intro" aria-hidden="true">
      <Star className="intro-star" />
      <span className="intro-word">Raudy</span>
    </div>
  );
}
