import { tracks, othersTrack } from "@/content";
import { arr, breakName, str, toneAt } from "@/lib/safe";
import Lines from "./Lines";

export default function Tracks() {
  const list = arr(tracks);
  const others = othersTrack && str(othersTrack.name).trim() ? othersTrack : null;
  return (
    <section id="tracks" className="tracks">
      {list.map((t, i) => {
        const tone = toneAt(t.tone, i);
        const items = Array.isArray(t.items) ? t.items.map(str).filter(Boolean) : [];
        return (
          <div key={i} className={`band band--${tone}${i % 2 === 1 ? " band--flip" : ""}`}>
            <div className="wrap band__grid">
              <div className="band__head" data-reveal>
                <h3 className="disp band__name">
                  <Lines text={breakName(t.name)} />
                </h3>
                {t.desc ? <p className="band__desc">{str(t.desc)}</p> : null}
              </div>
              {items.length > 0 ? (
                <ul className="band__list disp">
                  {items.map((s, n) => (
                    <li key={n} data-reveal style={{ "--i": n + 1 }}>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        );
      })}
      {others ? (
        <div className="wrap others" data-reveal>
          <h3 className="disp others__name">{str(others.name)}</h3>
          {others.desc ? <p className="others__desc">{str(others.desc)}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
