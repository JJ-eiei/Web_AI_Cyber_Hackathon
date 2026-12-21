import { benefits } from "@/content";
import { arr, oneOf, str } from "@/lib/safe";
import Lines from "./Lines";
import SectionHead from "./SectionHead";

export default function Benefits({ num, label }) {
  const places = arr(benefits?.places);
  const perks = arr(benefits?.perks);
  const hasTotal = str(benefits?.total).trim() !== "";
  if (!hasTotal && places.length === 0 && perks.length === 0) return null;
  return (
    <section id="benefits" className="wrap section">
      <SectionHead num={num} label={label} />
      {benefits?.heading ? (
        <h2 className="disp h2" data-reveal>
          <Lines text={benefits.heading} />
        </h2>
      ) : null}
      {hasTotal || places.length > 0 ? (
        <div className={`prize${hasTotal && places.length > 0 ? "" : " prize--single"}`}>
          {hasTotal ? (
            <div data-reveal>
              {benefits.totalLabel ? <div className="disp prize__label">{str(benefits.totalLabel)}</div> : null}
              <div className="disp prize__total">{str(benefits.total)}</div>
            </div>
          ) : null}
          {places.length > 0 ? (
            <ul className="prize__places" data-reveal style={{ "--i": 1 }}>
              {places.map((p, i) => (
                <li key={i} className={`place place--${oneOf(p.tone, ["violet", "blue", "rose"], "violet")}${p.big ? " place--big" : ""}`}>
                  <span className="disp place__label">{str(p.label)}</span>
                  <span className="disp place__amount">{str(p.amount)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      {perks.length > 0 ? (
        <div className="perks" style={{ "--cols": Math.min(perks.length, 3) }}>
          {perks.map((p, i) => (
            <div key={i} data-reveal style={{ "--i": i }}>
              <h3 className="disp perks__title">{str(p.title)}</h3>
              {p.text ? <p className="perks__text">{str(p.text)}</p> : null}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
