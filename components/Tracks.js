import { tracks, tracksHead } from "@/content";
import { arr, breakName, str, toneAt } from "@/lib/safe";
import Lines from "./Lines";
import Rich from "./Rich";
import SectionHead from "./SectionHead";

export default function Tracks({ num, label }) {
  const list = arr(tracks)
    .filter((t) => str(t.name).trim())
    .map((t, i) => ({
      ...t,
      tone: toneAt(t.tone, i),
      items: Array.isArray(t.items) ? t.items.map(str).filter((x) => x.trim()) : [],
    }));
  if (list.length === 0) return null;
  const h = tracksHead || {};

  return (
    <section id="tracks" className="tracks">
      <div className="wrap tracks__top">
        <SectionHead num={num} label={label} />
        <div className="head-row">
          {h.heading ? (
            <h2 className="disp h2" data-reveal>
              <Lines text={h.heading} />
            </h2>
          ) : null}
          {h.intro ? (
            <p className="head-row__text" data-reveal style={{ "--i": 1 }}>
              <Rich text={h.intro} />
            </p>
          ) : null}
        </div>
        <ul className="pick" style={{ "--cols": Math.min(list.length, 4) }}>
          {list.map((t, i) => (
            <li key={i} data-reveal style={{ "--i": i }}>
              <a href={`#track-${i + 1}`} className={`pick__cell pick__cell--${t.tone}`}>
                <span className="disp pick__name">{str(t.name).replace(/\n/g, " ")}</span>
                {t.desc ? <span className="pick__desc">{str(t.desc)}</span> : null}
                {t.items.length > 0 ? (
                  <span className="pick__count">
                    {t.items.length} {str(h.countSuffix)}
                  </span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {list.map((t, i) => (
        <div key={i} id={`track-${i + 1}`} className={`band band--${t.tone}${i % 2 === 1 ? " band--flip" : ""}`}>
          <div className="wrap band__grid">
            <div className="band__head" data-reveal>
              {h.pickLabel ? <div className="band__tag">{str(h.pickLabel)}</div> : null}
              <h3 className="disp band__name">
                <Lines text={breakName(t.name)} />
              </h3>
              {t.desc ? <p className="band__desc">{str(t.desc)}</p> : null}
            </div>
            {t.items.length > 0 ? (
              <div className="band__side">
                {h.itemsLabel ? <div className="band__tag">{str(h.itemsLabel)}</div> : null}
                <ul className="band__list disp">
                  {t.items.map((s, n) => (
                    <li key={n} data-reveal style={{ "--i": n + 1 }}>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </section>
  );
}
