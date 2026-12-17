import Star from "./Star";
import { FACTS } from "../data";

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {FACTS.map(([b, s]) => (
        <li key={b}>
          <b>{b}</b> · {s}
          <Star className="h-3 w-3" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
