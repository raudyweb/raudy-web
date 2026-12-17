import CaseStudy from "./CaseStudy";
import { useContent } from "../data";

/**
 * Trabajos en tarjetas: cada web se recorre al pasar el ratón o al tocarla,
 * sin retener el scroll de la página.
 */
export default function Works() {
  const { cases } = useContent();
  return (
    <div className="mx-auto max-w-wrap px-6">
      {cases.map((c, i) => (
        <CaseStudy key={c.n} c={c} flip={i % 2 === 1} />
      ))}
    </div>
  );
}
