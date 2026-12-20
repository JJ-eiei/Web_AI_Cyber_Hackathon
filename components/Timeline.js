import { timeline } from "@/content";
import { arr, str, toneAt } from "@/lib/safe";
import Lines from "./Lines";
import StageStatus from "./StageStatus";

export default function Timeline() {
  const stages = arr(timeline?.stages);
  if (stages.length === 0) return null;
  return (
    <section id="timeline" className="wrap section">
      <div className="head-row">
        <h2 className="disp h2" data-reveal>
          <Lines text={timeline?.heading} />
        </h2>
        {timeline?.intro ? (
          <p className="head-row__text" data-reveal style={{ "--i": 1 }}>
            {str(timeline.intro)}
          </p>
        ) : null}
      </div>
      <ol className="stairs" style={{ "--n": stages.length }}>
        {stages.map((s, i) => {
          const last = i === stages.length - 1 && stages.length > 1;
          return (
            <li key={i} className={`stage stage--${toneAt(s.tone, i)}`} data-reveal style={{ "--i": i, "--step": i }}>
              <div className="stage__top">
                <span className="disp stage__name">{str(s.stage)}</span>
                {s.uid ? <span className={`stage__uid${last ? " stage__uid--root" : ""}`}>uid: {str(s.uid)}</span> : null}
              </div>
              <div className="stage__body">
                {s.kicker ? <div className="disp stage__kicker">{str(s.kicker)}</div> : null}
                <h3 className="disp stage__title">{str(s.title)}</h3>
                {s.text ? <p className="stage__text">{str(s.text)}</p> : null}
                {s.date ? <div className="disp stage__date">{str(s.date)}</div> : null}
                {s.place ? <div className="stage__place">{str(s.place)}</div> : null}
                <StageStatus start={str(s.start)} end={str(s.end)} />
              </div>
            </li>
          );
        })}
      </ol>
      {timeline?.note ? <p className="fineprint">{str(timeline.note)}</p> : null}
    </section>
  );
}
