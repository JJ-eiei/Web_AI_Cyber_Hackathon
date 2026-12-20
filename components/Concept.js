import { concept } from "@/content";
import { parseMarked, str } from "@/lib/safe";

export default function Concept() {
  const parts = parseMarked(concept?.text);
  let n = -1;
  return (
    <section id="concept" className="concept">
      <div className="wrap">
        <h2 className="disp concept__statement" data-reveal>
          {parts.map((p, i) => {
            if (!p.color) return <span key={i}>{p.text}</span>;
            n += 1;
            return (
              <em key={i} style={{ "--c": p.color, "--n": n }}>
                {p.text}
              </em>
            );
          })}
        </h2>
        {concept?.note ? (
          <p className="concept__note" data-reveal style={{ "--i": 2 }}>
            {str(concept.note)}
          </p>
        ) : null}
      </div>
    </section>
  );
}
