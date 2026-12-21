import { site, hero } from "@/content";
import { arr, str } from "@/lib/safe";
import Lines from "./Lines";
import BinaryRain from "./BinaryRain";

export default function Hero() {
  const facts = arr(hero?.facts);
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__red" />
        <span className="hero__blue" />
        <span className="hero__purple" />
        <span className="tx tx--halftone" />
        <span className="tx tx--contour" />
        <BinaryRain color="--lavender" />
      </div>
      <div className="hero__inner">
        <div className="hero__labels disp">
          <span className="hero__l hero__l--red">
            {str(hero?.redLabel)}
            {hero?.redNote ? <small> · {hero.redNote}</small> : null}
          </span>
          <span className="hero__l hero__l--mid">{str(hero?.midLabel)}</span>
          <span className="hero__l hero__l--blue">
            {str(hero?.blueLabel)}
            {hero?.blueNote ? <small> · {hero.blueNote}</small> : null}
          </span>
        </div>
        <h1 className="hero__title disp">
          <Lines text={hero?.title} />
        </h1>
        <div className="hero__bottom">
          <div className="hero__lead">
            <p>{str(hero?.text)}</p>
            {facts.length > 0 ? (
              <dl className="hero__meta">
                {facts.map((f, i) => (
                  <div key={i}>
                    <dt>{str(f.label)}</dt>
                    <dd className="disp">{str(f.value)}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {hero?.button ? (
            <a href={site?.registerUrl || "#register"} className="btn btn--light btn--lg disp">
              {hero.button}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
