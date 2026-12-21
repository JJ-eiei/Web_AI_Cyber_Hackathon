import { concept } from "@/content";
import { arr, str, toneAt } from "@/lib/safe";
import Lines from "./Lines";
import SectionHead from "./SectionHead";
import BinaryRain from "./BinaryRain";

export default function Concept({ num, label }) {
  const c = concept || {};
  const steps = arr(c.steps).filter((s) => str(s.title).trim());
  return (
    <section id="concept" className="concept">
      <span className="tx tx--contour" aria-hidden="true" />
      <BinaryRain color="--purple" />
      <div className="wrap">
        <SectionHead num={num} label={label} />
        <div className="term" data-reveal>
          <div className="term__bar" aria-hidden="true">
            <span className="term__dot term__dot--red" />
            <span className="term__dot term__dot--purple" />
            <span className="term__dot term__dot--blue" />
            <span className="term__title">{str(c.windowTitle)}</span>
            <span className="term__rec">{str(c.rec)}</span>
          </div>
          <div className="term__body">
            {c.user || c.command ? (
              <div className="term__prompt" aria-hidden="true">
                <span className="term__user">{str(c.user)}</span>
                <span className="term__dim">:~$</span> <span className="term__cmd">{str(c.command)}</span>
              </div>
            ) : null}
            <h2 className="disp term__headline">
              <Lines text={c.headline} />
              <span className="term__cursor" aria-hidden="true" />
            </h2>
            {c.sub ? <p className="term__sub">{str(c.sub)}</p> : null}

            {steps.length > 0 ? (
              <>
                {c.stepsLabel ? <div className="term__label">{str(c.stepsLabel)}</div> : null}
                <ol className="cyc" style={{ "--n": steps.length }}>
                  {steps.map((s, i) => {
                    const tone = toneAt(s.tone, i);
                    return (
                      <li key={i} className={`cyc__item cyc__item--${tone}`} data-reveal style={{ "--i": i + 1 }}>
                        {i > 0 ? <span className="cyc__arr" aria-hidden="true"></span> : null}
                        <div className="cyc__card">
                          <div className="cyc__n">{String(i + 1).padStart(2, "0")}</div>
                          <h3 className="disp cyc__title">{str(s.title)}</h3>
                          {s.text ? <p className="cyc__text">{str(s.text)}</p> : null}
                          {s.team ? <div className="cyc__team">{str(s.team)}</div> : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : null}
            {c.loopNote ? (
              <p className="term__loop">
                <span aria-hidden="true">⟲</span> {str(c.loopNote)}
              </p>
            ) : null}
          </div>
        </div>
        {c.footNote ? (
          <p className="concept__foot" data-reveal style={{ "--i": 4 }}>
            <span aria-hidden="true">└─</span> {str(c.footNote)}
          </p>
        ) : null}
      </div>
    </section>
  );
}
